import domainData from '../rawData/DomainsData.json';

function findPlantIndices(plantName) {
    for (let domainIndex = 0; domainIndex < domainData.length; domainIndex++) {
      const domain = domainData[domainIndex];
  
      for (let businessIndex = 0; businessIndex < domain.Businesses.length; businessIndex++) {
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

  const globalFunctions = {
    findPlantIndices
  }
  export default globalFunctions