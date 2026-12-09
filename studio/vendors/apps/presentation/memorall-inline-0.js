// The saved appearance applies before the first paint, so a dark
      // window does not flash light while the app loads.
      try {
        var theme = localStorage.getItem("presentation:theme");
        document.documentElement.dataset.theme =
          theme === "light" || theme === "dark" ? theme : "system";
      } catch (error) {
        document.documentElement.dataset.theme = "system";
      }
