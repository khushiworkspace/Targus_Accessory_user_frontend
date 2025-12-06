export const getTranslation = (stringToTranslate: any, translations: any) => {
  let translated: any = translations?.filter(
    (translation: any) => translation.labelText === stringToTranslate
  );
  if (translated?.length > 0) {
    return translated?.[`0`]?.value;
  } else {
    return stringToTranslate;
  }
};

export const handleTranslation = (
  data: any,
  productInfo: any,
  currentlanguage: any,
  returnNonTranslated?:boolean

) => {
  if (
    !currentlanguage ||
    !productInfo?.translations ||
    productInfo?.translations?.length == 0
  || returnNonTranslated) {
    return productInfo?.[data];
  }

  return productInfo?.translations
    ?.filter((translation: any) => translation.languageId == currentlanguage)
    ?.[`0`]?.value?.filter((temp: any) =>
      Object.keys(temp).includes(`${data}`)
    )?.[0]?.[`${data}`];
};

// export const handleAttributeFilterTranslation = (
//   data: any,
//   productInfo: any,
//   currentlanguage: any,
//   defaultAttribute: any
// ) => {

//   if (!currentlanguage || productInfo == undefined || !productInfo?.translations) {
//     return defaultAttribute;
//   }

//   return productInfo?.translations?.filter(
//     (translation: any) => translation.languageId == currentlanguage
//   )?.[`0`]?.value;
// };

export const handleAttributeFilterTranslation = (
  data: any,
  productInfo: any,
  currentlanguage: any,
  defaultAttribute: any
) => {
  if (
    !currentlanguage ||
    productInfo === null ||
    !productInfo ||
    !productInfo.translations
  ) {
    return defaultAttribute;
  }

  const translatedValue = productInfo.translations.find(
    (translation: any) => translation.languageId === currentlanguage
  )?.value;

  if (translatedValue === undefined) {
    return defaultAttribute;
  }

  return translatedValue;
};

export const handleQuizTranslation = (
  data: any,
  translations: any,
  currentlanguage: any,
  defaultValue: any
) => {
  if (!currentlanguage || !translations) {
    return defaultValue;
  }

  return translations?.filter(
    (translation: any) => translation.languageId == currentlanguage
  )?.[`0`]?.[`${data}`];
};

export const handleFilterTranslation = (
  data: any,
  translations: any,
  currentlanguage: any,
  defaultValue: any
) => {
  if (!currentlanguage || !translations || translations?.length == 0) {
    return defaultValue;
  }

  return translations
    ?.filter((translation: any) => translation.languageId == currentlanguage)
    ?.[`0`]?.value?.filter((temp: any) =>
      Object.keys(temp).includes(`${data}`)
    )?.[0]?.[`${data}`];
};

export const handleAboutUsTranslation = (
  data: any,
  aboutUsObject: any,
  currentlanguage: any
) => {
  if (
    !currentlanguage ||
    !aboutUsObject?.translation ||
    aboutUsObject?.translation?.length <= 0
  ) {
    return data;
  }
  const currentAboutUs = aboutUsObject?.translation?.filter(
    (temp: any) => temp.languageId == currentlanguage
  );
  if (currentAboutUs?.length == 0) {
    return data;
  }
  else{
    return currentAboutUs?.[`0`]?.translation;
  }
 
};
