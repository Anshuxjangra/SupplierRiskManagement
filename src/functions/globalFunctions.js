// import domainData from "../rawData/DomainsData.json";

function findPlantIndices(plantName, domainData) {
  const trimmedPlantName = plantName.trim(); // Trim the input plant name

  for (let domainIndex = 0; domainIndex < domainData.length; domainIndex++) {
    const domain = domainData[domainIndex];

    for (let businessIndex = 0; businessIndex < domain.Businesses.length; businessIndex++) {
      const business = domain.Businesses[businessIndex];

      for (let plant of business.Plants) {
        // Trim the plant name for comparison
        if (plant.PlantName && plant.PlantName.trim() === trimmedPlantName) {
          return { domainIndex, businessIndex }; // Return both indices
        }
      }
    }
  }
  return null; // Return null if not found
}

function findDomainIndex(domainName, domainData) {
  const trimmedDomainName = domainName.trim(); // Trim the input domain name

  for (let i = 0; i < domainData.length; i++) {
    // Trim the domain name for comparison
    if (domainData[i].DomainName && domainData[i].DomainName.trim() === trimmedDomainName) {
      return i; // Return the index if found
    }
  }
  return null; // Return null if not found
}

function findDomainAndBusinessIndices(businessName, domainData) {
  const trimmedBusinessName = businessName.trim(); // Trim the input business name

  for (let domainIndex = 0; domainIndex < domainData.length; domainIndex++) {
    const domain = domainData[domainIndex];

    for (let businessIndex = 0; businessIndex < domain.Businesses.length; businessIndex++) {
      const business = domain.Businesses[businessIndex];
      // Trim the business name for comparison
      if (business.BusinessName && business.BusinessName.trim() === trimmedBusinessName) {
        return { domainIndex, businessIndex }; // Return both indices
      }
    }
  }
  return null; // Return null if not found
}

const globalFunctions = {
  findPlantIndices,
  findDomainAndBusinessIndices,
  findDomainIndex,
};

export default globalFunctions;
