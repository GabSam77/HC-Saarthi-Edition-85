(() => {
  const types = [
    ['Co-investments', 'Participate alongside other investors in the equity or debt of a specific real estate project. The investment depends on how that project performs.'],
    ['Upcoming projects', 'Explore residential developments ahead of launch, with a focus on the location, developer and homes planned.'],
    ['Income-generating assets', 'Invest in leased properties such as offices and warehouses. Rental income depends on the tenant, the lease terms and continued occupancy.'],
    ['Special situations', 'Provide capital when a project needs refinancing, restructuring or funding to reach completion. The route to repayment depends on resolving that specific need.'],
    ['Online bond platform', 'Explore bonds issued by real estate businesses. Compare the issuer, interest payments, maturity and any security backing the borrowing.']
  ];

  opportunityPage = function () {
    const cards = types.map(([title, description], index) => `
      <article class="op-type" id="op-type-${index}">
        <img src="assets/op-type-${index}.webp" alt="" decoding="async">
        <div class="op-copy"><h2>${title}</h2><p>${description}</p></div>
      </article>`).join('');
    return `<section class="op-directory" aria-label="Investment opportunities">
      ${pageHead('Investment Opportunities')}<div class="op-types">${cards}</div>
    </section>`;
  };
  if (ui.page === 'opportunities') window.render();
})();
