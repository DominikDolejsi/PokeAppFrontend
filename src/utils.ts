import { PokemonDB } from "./api/apiTypes.ts";
import {
  ARTWORK_URL_AVIF,
  ARTWORK_URL_PNG,
  GENDER_ICONS_URL,
  GENDER_TO_STRING,
  POKEMON_TYPE,
  THUMBNAIL_URL_AVIF,
  THUMBNAIL_URL_PNG,
  TYPE_ICONS_URL,
} from "./constants.ts";
import { PokemonType, TypeIconStyle } from "./types.ts";

export const preloadImage = (sources: { png: string; avif?: string }) => {
  const picture = document.createElement("picture");

  const sourceAvif = document.createElement("source");
  sourceAvif.srcset = sources.avif ?? "";
  sourceAvif.type = "image/avif";

  const sourcePng = document.createElement("source");
  sourcePng.srcset = sources.png;
  sourcePng.type = "image/png";

  const img = new Image();

  picture.append(sourceAvif, sourcePng, img);

  picture.style.position = "absolute";
  picture.style.visibility = "hidden";

  document.body.append(picture);

  img.onload = () => picture.remove();
  img.onerror = () => picture.remove();
};

export const preloadArtwork = (fileName: string) => {
  const png = getArtworkPngSrc(fileName);
  const avif = getArtworkAvifSrc(fileName);
  preloadImage({ png, avif });
};

export const preloadTypeIcons = (iconStyle: TypeIconStyle) => {
  for (const type in POKEMON_TYPE) {
    preloadImage({ png: getTypeIconSrc(type, iconStyle) });
  }
};

export const preloadGenderIcons = (white: boolean) => {
  for (const gender of Object.values(GENDER_TO_STRING)) {
    preloadImage({ png: getGenderIconSrc(gender, white) });
  }
};

export const getArtworkPngSrc = (fileName: string) => {
  return `${ARTWORK_URL_PNG}/${fileName}.png`;
};
export const getArtworkAvifSrc = (fileName: string) => {
  return `${ARTWORK_URL_AVIF}/${fileName}.avif`;
};
export const getThumbnailPngSrc = (fileName: string) => {
  return `${THUMBNAIL_URL_PNG}/${fileName}.png`;
};
export const getThumbnailAvifSrc = (fileName: string) => {
  return `${THUMBNAIL_URL_AVIF}/${fileName}.avif`;
};

export const getTypeIconSrc = (
  pokemonType: string,
  iconStyle: TypeIconStyle,
): string => {
  return `${TYPE_ICONS_URL}/${pokemonType}_${iconStyle}.png`;
};

export const getGenderIconSrc = (
  gender: string,
  white: boolean,
) => {
  return `${GENDER_ICONS_URL}/${gender}${white ? "_white" : ""}.png`;
};

export const preloadImagesInRange = (
  currentIndex: number,
  preloadStep: number,
  pokemonData: PokemonDB[],
) => {
  const preloadCallback = (pokemon: PokemonDB) => {
    preloadArtwork(pokemon.artwork);
  };

  const upperLimit = pokemonData.length;
  const lowerLimit = 0;
  const upperStep = currentIndex + preloadStep;
  const lowerStep = currentIndex - preloadStep;

  const sliceEnd = upperStep > upperLimit ? upperLimit : upperStep;
  const upperReminder = upperStep - upperLimit > 0 ? upperStep - upperLimit : 0;
  const sliceStart = lowerStep > lowerLimit ? lowerStep : lowerLimit;
  const lowerReminder = lowerStep + upperLimit > 0 ? lowerStep + upperLimit : 0;

  pokemonData.slice(sliceStart, sliceEnd).forEach(preloadCallback);
  pokemonData.slice(lowerLimit, upperReminder).forEach(preloadCallback);
  pokemonData.slice(lowerReminder, upperLimit).forEach(preloadCallback);
};

export const circularIndex = (
  current: number,
  delta: number,
  length: number,
) => {
  return (current + delta + length) % length;
};

export const entryToPokemonIndex = (index: number): number => index + 1;
export const pokemonToEntryIndex = (
  index: string,
  max: number,
): number | null => {
  const number = Number(index);

  if (!Number.isInteger(number)) {
    return null;
  }

  if (number < 1 || number > max) {
    return null;
  }

  return number - 1;
};

export const getSortedFormNames = (
  pokemon: PokemonDB[],
): Array<string | null> => {
  const formNames: Array<string | null> = [null];

  pokemon.sort().forEach((pokemon) => {
    if (pokemon.form !== null) {
      formNames.push(pokemon.form);
    }
  });

  return formNames;
};

export const isPokemonType = (type: string): type is PokemonType => {
  return type in POKEMON_TYPE;
};
