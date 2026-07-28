export type ArcanumId = 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22;
export type CalculationResult = { ok: true; arcanum: ArcanumId; total: number } | { ok: false; forbiddenTerm: string };

const LETTER_VALUES: Record<string, number> = {
  A:1,Á:1,À:1,Â:1,Ä:1,Ã:41,B:2,C:3,Ç:3,D:4,E:5,É:5,È:5,Ê:5,Ë:5,F:6,G:7,H:8,
  I:9,Í:9,Ì:9,Î:9,Ï:9,J:9,Y:9,Ý:9,K:10,L:20,M:30,N:40,Ñ:80,O:50,Ó:50,Ò:50,Ô:50,Ö:50,Õ:90,
  P:60,Q:70,R:80,S:90,T:100,U:200,Ú:200,Ù:200,Û:200,Ü:200,V:200,W:200,X:300,Z:400,
};
const FORBIDDEN_SUFFIXES = ["FILHO","NETO","SOBRINHO","JÚNIOR","JR","JUNIOR","SON","NEPHEW"];
const normalize = (name: string) => name.trim().toUpperCase();
const sumLetters = (name: string) => [...name].reduce((sum, char) => sum + (LETTER_VALUES[char] ?? 0), 0);
export const reduceToArcanum = (value: number): ArcanumId => {
  let current = value;
  while (current > 22) current = String(current).split("").reduce((sum, digit) => sum + Number(digit), 0);
  return (current || 22) as ArcanumId;
};
export function calculateArcanum(rawName: string): CalculationResult {
  const name = normalize(rawName);
  const forbiddenTerm = FORBIDDEN_SUFFIXES.find(term => new RegExp(`\\b${term}\\b`, "u").test(name));
  if (forbiddenTerm) return { ok: false, forbiddenTerm };
  const total = sumLetters(name);
  return { ok: true, arcanum: reduceToArcanum(total), total };
}
