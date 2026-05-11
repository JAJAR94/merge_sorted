export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const result: number[] = [];

  let i = 0;
  let j = collection_2.length - 1;
  let k = 0;

  while (i < collection_1.length || j >= 0 || k < collection_3.length) {
    const a = collection_1[i];
    const b = collection_2[j];
    const c = collection_3[k];

    const hasA = i < collection_1.length;
    const hasB = j >= 0;
    const hasC = k < collection_3.length;

    if (hasA && (!hasB || a <= b) && (!hasC || a <= c)) {
      result.push(a);
      i++;
    } else if (hasB && (!hasC || b <= c)) {
      result.push(b);
      j--;
    } else {
      result.push(c);
      k++;
    }
  }

  return result;
}
