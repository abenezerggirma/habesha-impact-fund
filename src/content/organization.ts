export const organization = {
  name: "Habesha Impact",
  legalName: "Habesha Impact Fund",
  legalStatus: "Approved U.S. 501(c)(3) Public Charity",
  origin: "Founded in the United States",
  ein: (process.env.NEXT_PUBLIC_ORGANIZATION_EIN || "").trim(),
  donationEmail: "donation@habeshaimpact.org",
  /**
   * Empty hides Zelle on the donate page. Money goes to whoever owns this address, so before filling it in,
   * send it $1 and see that it arrives. Waiting for that test: donations@habeshaimpact.org
   */
  zelleEmail: "",
  generalEmail: "info@habeshaimpact.org",
  taxNotice:
    "Habesha Impact Fund is a U.S. 501(c)(3) nonprofit. Your gift is tax-deductible in the United States as the law allows. Tax receipt available for every gift.",
};
