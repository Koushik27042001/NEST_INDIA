(() => {
  const preview = document.querySelector('.preview-layout');
  if (!preview) return;

  const examples = {
    tracker: {
      title: 'Team attendance',
      labels: ['Working', 'On break', 'Not checked in'],
      max: 12,
      steps: [
        ['8 of 12 checked in', [7, 1, 4], 'Anika is ready to start her shift.', 'Check Anika in'],
        ['9 of 12 checked in', [8, 1, 3], 'Anika is working. Start a break to pause her work timer.', 'Start break'],
        ['9 of 12 checked in', [7, 2, 3], 'Anika is on break. Her shift is still open.', 'End break'],
        ['9 of 12 checked in', [8, 1, 3], 'Anika is back at work. Her timer has resumed.']
      ]
    },
    crm: {
      title: 'Sales pipeline',
      labels: ['New leads', 'Proposals', 'Won'],
      max: 10,
      steps: [
        ['10 opportunities', [6, 3, 1], 'Northwind requested a quote. Move the lead into proposals.', 'Send sample proposal'],
        ['4 proposals open', [5, 4, 1], 'Northwind accepted the proposal. Record the sale.', 'Mark deal as won'],
        ['2 deals won', [5, 3, 2], 'Northwind moved from proposals to won.']
      ]
    },
    payroll: {
      title: 'Monthly payroll',
      labels: ['Pending review', 'Approved', 'Payslips ready'],
      max: 24,
      steps: [
        ['24 employees', [4, 20, 0], 'Four salary records still need approval.', 'Approve remaining records'],
        ['24 records approved', [0, 24, 0], 'All records are approved. Create the sample payslips.', 'Generate payslips'],
        ['24 payslips ready', [0, 0, 24], 'The sample payroll run is complete. No payments or emails were sent.']
      ]
    },
    bi: {
      title: 'Orders by region',
      labels: ['North', 'East', 'South', 'West'],
      max: 500,
      steps: [
        ['1,200 orders in April', [320, 240, 370, 270], 'Compare monthly orders across four regions.', 'Show May'],
        ['1,380 orders in May', [355, 330, 410, 285], 'Orders rose 15% from April. The East region added 90 orders.', 'Show June'],
        ['1,470 orders in June', [390, 340, 460, 280], 'South led June with 460 orders. Total orders rose by 90 from May.']
      ]
    }
  };

  const choices = preview.querySelectorAll('[data-product]');
  const panel = preview.querySelector('.preview-panel');
  const bars = preview.querySelector('.preview-bars');
  const action = preview.querySelector('.preview-action');
  const reset = preview.querySelector('.preview-reset');
  let example;
  let step;

  function render() {
    const [metric, values, note, next] = example.steps[step];
    preview.querySelector('.preview-metric').textContent = metric;
    preview.querySelector('.preview-note').textContent = note;
    values.forEach((value, i) => {
      const row = bars.children[i];
      row.querySelector('b').textContent = value;
      row.querySelector('i').style.transform = 'scaleX(' + value / example.max + ')';
    });
    action.textContent = next || 'Try again';
    reset.hidden = !step || !next;
  }

  function select(choice) {
    choices.forEach(button => button.setAttribute('aria-pressed', String(button === choice)));
    example = examples[choice.dataset.product];
    step = 0;
    panel.querySelector('h3').textContent = example.title;
    bars.replaceChildren(...example.labels.map(label => {
      const row = document.createElement('div');
      row.innerHTML = '<span></span><div><i></i></div><b></b>';
      row.querySelector('span').textContent = label;
      return row;
    }));
    render();
  }

  choices.forEach(choice => choice.addEventListener('click', () => select(choice)));
  action.addEventListener('click', () => {
    step = (step + 1) % example.steps.length;
    render();
  });
  reset.addEventListener('click', () => {
    step = 0;
    render();
    action.focus({ preventScroll: true });
  });
  select(choices[0]);
  preview.hidden = false;
})();
