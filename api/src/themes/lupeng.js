const lupengTheme = {
  BASE: {
    'text-align': 'left',
    'color': '#3f3f3f',
    'line-height': '1.5'
  },
  BASE_BLOCK: {
    'margin': '20px 10px'
  },
  // block element
  block: {
    h2: {
      'font-size': '140%',
      'text-align': 'center',
      'font-weight': 'normal',
      'text-align': 'center',
      'margin': '80px 10px 40px 10px'
    },
    h3: {
      'font-weight': 'bold',
      'font-size': '120%',
      'margin': '40px 10px 20px 10px'
    },
    p: {
      'margin': '10px 10px',
      'line-height': '1.6'
    },
    blockquote: {
      'color': '#6a737d',
      'padding': '1px 0 1px 10px',
      'background': 'rgba(27,31,35,0.05)',
      'border-left': '3px solid #dfe2e5',
    },
    code: {
      'font-size': '80%',
      'overflow': 'auto',
      'color': '#333',
      'background': 'rgb(247, 247, 247)',
      'border-radius': '3px',
      'padding': '16px',
      'line-height': '1.3',
      'border': 'none',
      'margin': '20px 0',
    },
    image: {
      'border-radius': '4px',
      'display': 'block',
      'margin': '20px auto',
      'width': '100%',
    },
    image_org: {
      'border-radius': '4px',
      'display': 'block',
    },
    ol: {
      'margin-left': '0',
      'padding-left': '20px'
    },
    ul: {
      'margin-left': '0',
      'padding-left': '20px',
      'list-style': 'circle',
    },
    footnotes: {
      'margin': '10px 10px',
      'font-size': '14px'
    }
  },
  inline: {
    // inline element
    listitem: {
      'text-indent': '-20px',
      'display': 'block',
      'margin': '10px 10px',
    },
    codespan: {
      'font-size': '90%',
      'color': '#e36209',
      'background': '#f6f8fa',
      'padding': '3px 5px',
      'border-radius': '3px',
    },
    link: {
      'color': '#0366d6'
    },
    strong: {
      'color': '#24292e'
    },
    table: {
      'border-collapse': 'collapse',
      'margin': '20px 0',
    },
    thead: {
      'background': '#f6f8fa',
    },
    td: {
      'font-size': '80%',
      'border': '1px solid #eaecef',
      'padding': '6px 13px',
    },
    footnote: {
      'font-size': '12px',
    }
  }
};

module.exports = lupengTheme;