try {
        const t = localStorage.getItem('pdf-editor:theme');
        if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
      } catch {}
      // The SDK forwards desktop commands into DOM actions. Other windows (including a
      // website that opened this tab) must not be able to operate the editor this way.
      const desktopMessages = new Set([
        'click',
        'focus',
        'drag',
        'drop',
        'itemsOpened',
        'windowWillClose',
        'pictureInPictureClosed',
      ]);
      window.addEventListener(
        'message',
        (event) => {
          if (
            desktopMessages.has(event.data?.msg) &&
            !(
              globalThis.puter?.env === 'app' &&
              window.parent !== window &&
              event.source === window.parent
            )
          )
            event.stopImmediatePropagation();
        },
        true,
      );
