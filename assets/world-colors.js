export const continentColors = {
  america: "#91c988", africa: "#eec26b", europa: "#a2afea",
  asia: "#f09892", oceania: "#efab78", antartida: "#74dae6",
};

export function mapColor(id, discoveries) {
  return discoveries.includes(id) ? continentColors[id] : "#dedede";
}

export const oceanColors = ["#bcebf4", "#67b9d5"];
