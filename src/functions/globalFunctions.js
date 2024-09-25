import domainData from "../rawData/DomainsData.json";

function findPlantIndices(plantName) {
  for (let domainIndex = 0; domainIndex < domainData.length; domainIndex++) {
    const domain = domainData[domainIndex];

    for (
      let businessIndex = 0;
      businessIndex < domain.Businesses.length;
      businessIndex++
    ) {
      const business = domain.Businesses[businessIndex];

      for (let plant of business.Plants) {
        if (plant.PlantName === plantName) {
          return { domainIndex, businessIndex };
        }
      }
    }
  }
  return null;
}
function findDomainIndex(domainName) {
  for (let i = 0; i < domainData.length; i++) {
    if (domainData[i].DomainName === domainName) {
      return i;
    }
  }
  return null; // Return null if not found
}

function findDomainAndBusinessIndices(businessName) {
  for (let domainIndex = 0; domainIndex < domainData.length; domainIndex++) {
    const domain = domainData[domainIndex];

    for (
      let businessIndex = 0;
      businessIndex < domain.Businesses.length;
      businessIndex++
    ) {
      const business = domain.Businesses[businessIndex];
      if (business.BusinessName === businessName) {
        return { domainIndex, businessIndex }; // Return both indices
      }
    }
  }
  return null; // Return null if not found
}

const globalFunctions = {
  findPlantIndices,
  findDomainAndBusinessIndices,
  findDomainIndex
};
export default globalFunctions;
