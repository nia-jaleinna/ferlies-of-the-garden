const Unlock = (function () {
  const KEY = "ferlies_final_endings";
  const FINAL = [9, 10, 11];   // endings that unlock the analogy
  const REQUIRE = "any";       // "any" = one of them, "all" = all three

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
    catch (e) { return []; }
  }

  return {
    record: function (n) {
      if (!FINAL.includes(n)) return;
      const found = read();
      if (!found.includes(n)) {
        found.push(n);
        try { localStorage.setItem(KEY, JSON.stringify(found)); } catch (e) {}
      }
    },
    isUnlocked: function () {
      const found = read();
      return REQUIRE === "all"
        ? FINAL.every(function (n) { return found.includes(n); })
        : found.length > 0;
    }
  };
})();