import { describe, expect, test } from "bun:test";
import { merge } from "./merge";

describe("merge()", () => {

  test("basic case", () => {
    const c1 = [1, 4, 7];        
    const c2 = [9, 6, 3];        
    const c3 = [2, 5, 8];       
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test("arrays with negative values", () => {
    const c1 = [-5, -2, 1];
    const c2 = [4, 0, -3];
    const c3 = [-4, -1, 3];
    expect(merge(c1, c2, c3)).toEqual([-5, -4, -3, -2, -1, 0, 1, 3, 4]);
  });


  test("dup arrays", () => {
    const c1 = [1, 3, 5];
    const c2 = [6, 4, 2];
    const c3 = [1, 3, 5];
    expect(merge(c1, c2, c3)).toEqual([1, 1, 2, 3, 3, 4, 5, 5, 6]);
  });

  test("all same arrays", () => {
    const c1 = [1, 2, 3];
    const c2 = [3, 2, 1];
    const c3 = [1, 2, 3];
    expect(merge(c1, c2, c3)).toEqual([1, 1, 1, 2, 2, 2, 3, 3, 3]);
  });

  test("all three arrays empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  test("collection_1 empty", () => {
    const c1: number[] = [];
    const c2 = [5, 3, 1];
    const c3 = [2, 4, 6];
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test("collection_2 empty", () => {
    const c1 = [1, 3, 5];
    const c2: number[] = [];
    const c3 = [2, 4, 6];
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test("collection_3 empty", () => {
    const c1 = [1, 3, 5];
    const c2 = [6, 4, 2];
    const c3: number[] = [];
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test("1 element in each array", () => {
    expect(merge([1], [3], [2])).toEqual([1, 2, 3]);
  });

  test("all arrays contain same value", () => {
    expect(merge([5], [5], [5])).toEqual([5, 5, 5]);
  });

});
