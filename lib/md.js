/* Shared with the single-file build. */
/* Minimal, safe Markdown renderer for READMEs.
   Everything is HTML-escaped first; only the markup this function emits reaches the page.
   Supports: headings, paragraphs, bold/italic/strike, inline code, fenced code, tables,
   nested lists, blockquotes, rules, links, images (rendered as links, so no external loads).
   base: the repo's GitHub URL, used to resolve relative links. */
export function renderMd(src, base){
  const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const abs=(u,img)=>{
    u=u.trim();
    if(/^(https?:|mailto:|#)/i.test(u)) return u;
    if(!base) return u;
    return base.replace(/\/$/,"")+(img?"/raw/main/":"/blob/main/")+u.replace(/^\.?\//,"");
  };
  const safeHref=u=>/^(https?:|mailto:|#)/i.test(u)?u:"#";
  function inline(t){
    const codes=[];
    t=esc(t).replace(/`([^`]+)`/g,(m,c)=>{codes.push(c);return "\u0000"+(codes.length-1)+"\u0000";});
    t=t.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;[^&]*&quot;)?\)/g,(m,alt,u)=>`<a class="md-img" href="${esc(safeHref(abs(u,true)))}" target="_blank" rel="noopener">${alt||"image"}</a>`);
    t=t.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;[^&]*&quot;)?\)/g,(m,txt,u)=>`<a href="${esc(safeHref(abs(u)))}" target="_blank" rel="noopener">${txt}</a>`);
    t=t.replace(/(^|[\s(])((?:https?:\/\/)[^\s<)]+)/g,(m,pre,u)=>`${pre}<a href="${esc(u)}" target="_blank" rel="noopener">${u}</a>`);
    t=t.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/__([^_]+)__/g,"<strong>$1</strong>");
    t=t.replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)/g,"$1<em>$2</em>").replace(/(^|[^_\w])_([^_\n]+)_(?!\w)/g,"$1<em>$2</em>");
    t=t.replace(/~~([^~]+)~~/g,"<del>$1</del>");
    return t.replace(/\u0000(\d+)\u0000/g,(m,i)=>"<code>"+codes[+i]+"</code>");
  }
  // strip a few harmless container tags, escape the rest
  src=src.replace(/\r\n?/g,"\n").replace(/<\/?(div|sub|sup|p|br|center|details|summary)\b[^>]*>/gi,"");
  const lines=src.split("\n"); const out=[]; let i=0;
  const isTableSep=l=>/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l);
  const splitRow=l=>l.trim().replace(/^\|/,"").replace(/\|$/,"").split(/(?<!\\)\|/).map(c=>c.trim().replace(/\\\|/g,"|"));
  function para(buf){ if(!buf.length) return; // soft breaks flow into one line, as GitHub does; two trailing spaces or a backslash force a break
    out.push("<p>"+buf.map((l,k)=>inline(l.replace(/(\s{2,}|\\)$/,""))+(k<buf.length-1&&/(\s{2,}|\\)$/.test(l)?"<br>":" ")).join("").trim()+"</p>"); }
  function list(startIndent){
    const tag=/^\s*\d+[.)]\s/.test(lines[i])?"ol":"ul"; let html="<"+tag+">";
    while(i<lines.length){
      const l=lines[i]; const m=l.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
      if(!m){ if(/^\s*$/.test(l)){ // blank: list continues only if next item is a list item
          let j=i+1; while(j<lines.length&&/^\s*$/.test(lines[j]))j++;
          if(j<lines.length&&/^(\s*)([-*+]|\d+[.)])\s+/.test(lines[j])&&lines[j].match(/^(\s*)/)[1].length>=startIndent){i=j;continue;}
          break; }
        // continuation line inside an item
        if(l.match(/^(\s*)/)[1].length>startIndent){ html=html.replace(/<\/li>$/,"")+" "+inline(l.trim())+"</li>"; i++; continue; }
        break; }
      const ind=m[1].length;
      if(ind<startIndent) break;
      if(ind>startIndent){ html=html.replace(/<\/li>$/,"")+list(ind)+"</li>"; continue; }
      let txt=m[3]; const task=txt.match(/^\[( |x|X)\]\s+(.*)$/);
      if(task) txt=(task[1]===" "?"☐ ":"☑ ")+task[2];
      html+="<li>"+inline(txt)+"</li>"; i++;
    }
    return html+"</"+tag+">";
  }
  let buf=[];
  while(i<lines.length){
    const l=lines[i];
    let m;
    if((m=l.match(/^\s*(```|~~~)\s*(\w+)?\s*$/))){ para(buf);buf=[]; const fence=m[1]; const code=[]; i++;
      while(i<lines.length&&!lines[i].trim().startsWith(fence)){code.push(lines[i]);i++;} i++;
      out.push("<pre><code"+(m[2]?` class="lang-${esc(m[2])}"`:"")+">"+esc(code.join("\n"))+"</code></pre>"); continue; }
    if((m=l.match(/^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/))){ para(buf);buf=[]; const n=Math.min(6,m[1].length+1); out.push(`<h${n}>${inline(m[2])}</h${n}>`); i++; continue; }
    if(/^\s{0,3}([-*_])(\s*\1){2,}\s*$/.test(l)){ para(buf);buf=[]; out.push("<hr>"); i++; continue; }
    if(/^\s*\|/.test(l)&&i+1<lines.length&&isTableSep(lines[i+1])){ para(buf);buf=[];
      const head=splitRow(l); i+=2; const rows=[];
      while(i<lines.length&&/^\s*\|/.test(lines[i])){rows.push(splitRow(lines[i]));i++;}
      out.push("<table><thead><tr>"+head.map(c=>"<th>"+inline(c)+"</th>").join("")+"</tr></thead><tbody>"+
        rows.map(r=>"<tr>"+head.map((_,k)=>"<td>"+inline(r[k]||"")+"</td>").join("")+"</tr>").join("")+"</tbody></table>"); continue; }
    if(/^\s*>/.test(l)){ para(buf);buf=[]; const q=[]; while(i<lines.length&&/^\s*>/.test(lines[i])){q.push(lines[i].replace(/^\s*>\s?/,""));i++;}
      out.push("<blockquote>"+renderMd(q.join("\n"),base)+"</blockquote>"); continue; }
    if((m=l.match(/^(\s*)([-*+]|\d+[.)])\s+/))){ para(buf);buf=[]; out.push(list(m[1].length)); continue; }
    if(/^\s*$/.test(l)){ para(buf);buf=[]; i++; continue; }
    if(/^\s{4,}\S/.test(l)&&!buf.length){ const code=[]; while(i<lines.length&&(/^\s{4,}\S/.test(lines[i])||/^\s*$/.test(lines[i]))){code.push(lines[i].replace(/^\s{4}/,""));i++;}
      while(code.length&&!code[code.length-1].trim())code.pop(); out.push("<pre><code>"+esc(code.join("\n"))+"</code></pre>"); continue; }
    buf.push(l.replace(/^\s+/,"")); i++;
  }
  para(buf);
  return out.join("\n");
}
