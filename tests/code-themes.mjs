import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
// Read the CSS literal without executing the plugin or loading DSH.
const css = source.split('const CSS = `')[1].split('`')[0].replaceAll('\\\\', '\\')
const rows = [
  ['light', '浅色输入框', '#fff', '#1e1e1e'],
  ['dark', '深色输入框', '#1e1e1e', '#fff'],
  ['gray', '灰色输入框', '#2c3035', '#d7dce0'],
  ['custom', '自定义背景', '#1e1e1e', '#fff'],
  ['inherited', '上层样式继承', '#1e1e1e', '#fff'],
  ['tokens', '宿主提供背景变量', '#1e1e1e', '#fff'],
]
console.log(`<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
<title>Markdown 代码背景测试</title>
<style>
body { display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:12px;background:#a8b0b4;font:16px/1.6 system-ui; }
section { padding:16px;border-radius:12px }
h2 { margin:0 0 16px;font-size:17px } p { margin:0 }
#custom [data-composer-input] { --dml-code-block-bg:#273b57; --dml-code-bg:#4a2a46 }
#inherited { --dml-code-block-bg:#173d35; --dml-code-bg:#3f3420 }
#tokens { --dsw-alias-bg-base:#343245; --dsw-alias-bg-primary:#6f4833 }
${css}
</style>
${rows.map(([id,label,bg,ink]) => `<section id="${id}" style="background:${bg};color:${ink}">
<h2>${label}</h2>
<div data-composer-input>
  <p class="dml-line dml-fence-open"></p>
  <p class="dml-line dml-fence-body"><span>const total = 1 + 2</span></p>
  <p class="dml-line dml-fence-body dml-caret"><span>console.log(total)</span></p>
  <p class="dml-line dml-fence-close"></p>
  <p class="dml-line">普通行 <code class="dml-code-run-start dml-code-run-end">total</code></p>
  <p class="dml-line dml-caret">光标行 <code class="dml-code-run-start dml-code-run-end">total</code></p>
</div>
<code>Outside composer</code>
</section>`).join('\n')}</html>`)
