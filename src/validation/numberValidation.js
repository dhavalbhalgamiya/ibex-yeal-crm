export const numEn = num => {
  let result = new Intl.NumberFormat("en", {
    maximumSignificantDigits: 3
  }).format(num);
  return result;
};

export const numPrice = num => {
  if (num === 0) {
    let result = new Intl.NumberFormat("ja-JP", {
      style: "currency",
      currency: "USD",
      maximumSignificantDigits: 3
    }).format(num);
    return result;
  }
  let result = new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "USD"
  }).format(num);
  return result;
};

export const signNum = num => {
  let result = new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "USD",
    maximumSignificantDigits: 3
  }).format(num);
  return result;
};
export const signPrice = num => {
  let result = new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "USD"
  }).format(num);
  return result.split(".00")[0];
};
