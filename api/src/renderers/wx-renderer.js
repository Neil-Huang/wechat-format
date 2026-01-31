const marked = require('marked');

// 配置marked
marked.setOptions({
  breaks: true,
  gfm: true
});
const FuriganaMD = require('../FuriganaMD');

class WxRenderer {
  constructor(opts) {
    this.opts = opts;
    this.ENV_USE_REFERENCES = true;
    this.ENV_STETCH_IMAGE = true;
    this.footnotes = [];
    this.footnoteindex = 0;
    this.styleMapping = null;
    this.FONT_FAMILY_MONO = "Operator Mono, Consolas, Monaco, Menlo, monospace";
  }

  COPY(base, extend) {
    return Object.assign({}, base, extend);
  }

  buildTheme(themeTpl) {
    const mapping = {};
    const base = this.COPY(themeTpl.BASE, {
      'font-family': this.opts.fonts,
      'font-size': this.opts.size
    });
    const base_block = this.COPY(base, {
      'margin': '20px 10px'
    });
    for (const ele in themeTpl.inline) {
      if (themeTpl.inline.hasOwnProperty(ele)) {
        const style = themeTpl.inline[ele];
        if (ele === 'codespan') {
          style['font-family'] = this.FONT_FAMILY_MONO;
        }
        mapping[ele] = this.COPY(base, style);
      }
    }
    for (const ele in themeTpl.block) {
      if (themeTpl.block.hasOwnProperty(ele)) {
        const style = themeTpl.block[ele];
        if (ele === 'code') {
          style['font-family'] = this.FONT_FAMILY_MONO;
        }
        mapping[ele] = this.COPY(base_block, style);
      }
    }
    return mapping;
  }

  S(tokenName) {
    const arr = [];
    const dict = this.styleMapping[tokenName];
    for (const key in dict) {
      arr.push(key + ':' + dict[key]);
    }
    return 'style="' + arr.join(';') + '"';
  }

  addFootnote(title, link) {
    this.footnoteindex += 1;
    this.footnotes.push([this.footnoteindex, title, link]);
    return this.footnoteindex;
  }

  buildFootnotes() {
    const footnoteArray = this.footnotes.map((x) => {
      if (x[1] === x[2]) {
        return '<code style="font-size: 90%; opacity: 0.6;">[' + x[0] + ']</code>: <i>' + x[1] +'</i><br/>';
      }
      return '<code style="font-size: 90%; opacity: 0.6;">[' + x[0] + ']</code> ' + x[1] + ': <i>' + x[2] +'</i><br/>';
    });
    return '<h3 ' + this.S('h3') + '>References</h3><p ' + this.S('footnotes') + '>' + footnoteArray.join('\n') + '</p>';
  }

  setOptions(newOpts) {
    this.opts = this.COPY(this.opts, newOpts);
  }

  hasFootnotes() {
    return this.footnotes.length !== 0;
  }

  getRenderer() {
    this.footnotes = [];
    this.footnoteindex = 0;

    this.styleMapping = this.buildTheme(this.opts.theme);
    const renderer = new marked.Renderer();
    FuriganaMD.register(renderer);

    const self = this;

    renderer.heading = function (text, level) {
      if (level < 3) {
        return '<h2 ' + self.S('h2') + '>' + text + '</h2>';
      } else {
        return '<h3 ' + self.S('h3') + '>' + text + '</h3>';
      }
    };

    renderer.paragraph = function (text) {
      return '<p ' + self.S('p') + '>' + text + '</p>';
    };

    renderer.blockquote = function (text) {
      return '<blockquote ' + self.S('blockquote') + '>' + text + '</blockquote>';
    };

    renderer.code = function (text, infostring) {
      text = text.replace(/</g, "&lt;");
      text = text.replace(/>/g, "&gt;");

      const lines = text.split('\n');
      const codeLines = [];
      const numbers = [];
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        codeLines.push('<code><span class="code-snippet_outer">' + (line || '<br>') + '</span></code>');
        numbers.push('<li></li>');
      }
      const lang = infostring || '';
      return '<section class="code-snippet__fix code-snippet__js">'
        + '<ul class="code-snippet__line-index code-snippet__js">' + numbers.join('')+'</ul>'
        + '<pre class="code-snippet__js" data-lang="'+lang+'">'
          + codeLines.join('')
        + '</pre></section>';
    };

    renderer.codespan = function (text, infostring) {
      return '<code ' + self.S('codespan') + '>' + text + '</code>';
    };

    renderer.listitem = function (text) {
      return '<span ' + self.S('listitem') + '><span style="margin-right: 10px;"><%s/></span>' + text + '</span>';
    };

    renderer.list = function (text, ordered, start) {
      const segments = text.split('<%s/>');
      if (!ordered) {
        text = segments.join('•');
        return '<p ' + self.S('ul') + '>' + text + '</p>';
      }
      text = segments[0];
      for (let i = 1; i < segments.length; i++) {
        text = text + i + '.' + segments[i];
      }
      return '<p ' + self.S('ol') + '>' + text + '</p>';
    };

    renderer.image = function (href, title, text) {
      return '<img ' + self.S(self.ENV_STETCH_IMAGE ? 'image' : 'image_org') + ' src="' + href + '" title="'+title+'" alt="'+text+'"/>';
    };

    renderer.link = function (href, title, text) {
      if (href.indexOf('https://mp.weixin.qq.com') === 0) {
        return '<a href="' + href +'" title="' + (title || text) + '" ' + self.S('wx_link') +'>' + text + '</a>';
      } else if (href === text) {
        return text;
      } else {
        if (self.ENV_USE_REFERENCES) {
          const ref = self.addFootnote(title || text, href);
          return '<span ' + self.S('link') + '>' + text + '<sup>['+ref+']</sup></span>';
        } else {
          return '<a href="' + href +'" title="' + (title || text) + '" ' + self.S('link') + '>' + text + '</a>';
        }
      }
    };

    renderer.strong = renderer.em = function (text) {
      return '<strong ' + self.S('strong') + '>' + text + '</strong>';
    };

    renderer.table = function (header, body) {
      return '<table ' + self.S('table') + '><thead ' + self.S('thead') + '>' + header + '</thead><tbody>' + body + '</tbody></table>';
    };

    renderer.tablecell = function (text, flags) {
      return '<td ' + self.S('td') + '>' + text + '</td>';
    };

    renderer.hr = function() {
      return '<hr style="border-style: solid;border-width: 1px 0 0;border-color: rgba(0,0,0,0.1);-webkit-transform-origin: 0 0;-webkit-transform: scale(1, 0.5);transform-origin: 0 0;transform: scale(1, 0.5);">';
    };

    return renderer;
  }

  render(source) {
    const renderer = this.getRenderer();
    
    // 使用正确的marked API
    let output = marked.parse(source, { renderer: renderer });
    if (this.hasFootnotes()) {
      output += this.buildFootnotes();
    }
    return output;
  }
}

module.exports = WxRenderer;