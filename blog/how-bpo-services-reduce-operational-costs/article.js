(async () => {
  const status = document.querySelector('#status');
  try {
    const posts = await window.NestBackend.getBlogs();
    const post = posts.find(item => item._id === '6b27db50f5aba9d7216a29b9');
    if (!post) {
      status.textContent = 'This article is currently unavailable.';
      return;
    }
    const article = document.querySelector('main article');
    const copy = document.querySelector('#copy');
    const lines = post.fields.body.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    article.querySelector('h1').textContent = post.fields.title;
    article.querySelector('.lead').textContent = lines.shift();

    const headings = new Set([
      'What Is Business Process Outsourcing (BPO)?',
      '7 Ways BPO Services Help Reduce Operational Costs',
      'In-House Operations vs. BPO Services: Cost Comparison',
      'Illustrative Example: How BPO Can Reduce Monthly Operational Costs',
      'Industries That Can Benefit From BPO Services',
      'How to Choose the Right BPO Service Provider',
      'Why Choose NEST India for Business Process Outsourcing?',
      'Frequently Asked Questions', 'Conclusion',
      'Transform Your Business Operations With NEST India'
    ]);
    const links = new Map([
      ['business process outsourcing', 'services.html#business-support'],
      ['it and software development solutions', 'services.html#software'],
      ['ai data annotation', 'services.html#ai'],
      ['market research and survey management', 'services.html#research'],
      ['workforce management', 'services.html#workforce'],
      ['statutory compliance', 'compliance.html']
    ]);
    function add(parent, tag, text = '') {
      const element = document.createElement(tag);
      element.textContent = text;
      parent.append(element);
      return element;
    }
    function linkedText(parent, text) {
      for (const [phrase, url] of links) {
        const start = text.toLowerCase().indexOf(phrase);
        if (start < 0) continue;
        parent.append(text.slice(0, start));
        add(parent, 'a', text.slice(start, start + phrase.length)).href = url;
        links.delete(phrase);
        linkedText(parent, text.slice(start + phrase.length));
        return;
      }
      parent.append(text);
    }

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (headings.has(line)) {
        add(copy, 'h2', line);
      } else if (/^\d+\. |^Common Business Process Outsourcing Services$|^Our Business Solutions$/.test(line)) {
        add(copy, 'h3', line);
      } else if (line.startsWith('- ')) {
        const list = add(copy, 'ul');
        do {
          linkedText(add(list, 'li'), lines[i].slice(2));
          i++;
        } while (lines[i]?.startsWith('- '));
        i--;
      } else if (line.includes('\t')) {
        const wrap = add(copy, 'div');
        wrap.className = 'table-wrap';
        wrap.tabIndex = 0;
        const table = add(wrap, 'table');
        const header = add(table, 'thead');
        const body = add(table, 'tbody');
        const row = add(header, 'tr');
        for (const label of line.split('\t')) add(row, 'th', label).scope = 'col';
        while (lines[i+1]?.includes('\t')) {
          const cells = lines[++i].split('\t');
          const tr = add(body, 'tr');
          for (const cell of cells) add(tr, 'td', cell);
          if (cells[0] === 'Total monthly cost') {
            const costs = cells.slice(1).map(cell => Number(cell.replace(/[^0-9.]/g, '')));
            if (costs.length !== 2 || !costs.every(n => n > 0)) continue;
            const chart = add(copy, 'figure');
            add(chart, 'b', 'Illustrative monthly operating costs');
            costs.forEach((cost, index) => {
              add(chart, 'strong', (index ? 'Outsourced ' : 'In-house ') + cells[index+1]);
              add(chart, 'span').style.width = (100 * cost / Math.max(...costs)) + '%';
            });
            add(chart, 'figcaption', 'Hypothetical example. Actual costs and savings vary.');
          }
        }
      } else if (line.endsWith('?') && lines[i+1]) {
        const faq = add(copy, 'details');
        add(faq, 'summary', line);
        add(faq, 'p', lines[++i]);
      } else if (line === 'Visit: https://nestindia.net/') {
        const contact = add(copy, 'a', 'Contact NEST India ');
        add(contact, 'span', '→').className = 'button-arrow';
        contact.className = 'cta';
        contact.href = 'contact.html#enquiry';
      } else {
        linkedText(add(copy, 'p'), line);
      }
    }
    status.hidden = true;
    article.hidden = false;
  } catch {
    status.textContent = 'The article could not be loaded. Please refresh the page to try again.';
  }
})();
