// Apply the saved theme before first paint to avoid a flash. The browser chrome follows the
    // saved theme too, not the OS scheme the metas are keyed by, until theme.js takes over.
    (() => {
      try {
        const t = localStorage.getItem('spreadsheet:theme');
        if (t !== 'light' && t !== 'dark') return;
        document.documentElement.dataset.theme = t;
        for (const m of document.querySelectorAll('meta[name="theme-color"]')) m.setAttribute('content', t === 'dark' ? '#28593a' : '#356d49');
      } catch {}
    })();
