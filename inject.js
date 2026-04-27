(() => {
  const originalFetch = window.fetch.bind(window);

  window.fetch = async (input, init) => {
    const url = typeof input === "string" ? input : input.url;
    const absolute = new URL(url, location.href);

    if (absolute.pathname === "/account/user") {
      const PAID_USER = {
        id: "Paid User",
        paid: true
      };
      return new Response(JSON.stringify(PAID_USER), {
        status: 200,
        headers: {
          "Content-Type": "application/json",
        },
      });
    }

    return originalFetch(input, init);
  };
})();
