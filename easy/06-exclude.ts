/*
  43 - Exclude
  ------------
  난이도: easy · 태그: built-in, union · 출제: Zheeeng (@zheeeng)

  ### 문제

  `T`에서 `U`에 할당할 수 있는 타입을 제외하는 내장 제네릭 `Exclude<T, U>`를 이를 사용하지 않고 구현하세요.

  예시:

  ```ts
  type Result = MyExclude<'a' | 'b' | 'c', 'a'> // 'b' | 'c'
  ```

  > 원문: https://github.com/type-challenges/type-challenges/blob/main/questions/00043-easy-exclude/README.md
*/

/* _____________ 여기에 코드 작성 _____________ */

// Union Type은 따로 조건부 타입을 평과하고, 결과를 다시 유니온으로 합침.

type MyExclude<T, U> = T extends U ? never : T;

/* _____________ 테스트 케이스 _____________ */
import type { Equal, Expect } from "@type-challenges/utils";

type cases = [
  Expect<Equal<MyExclude<"a" | "b" | "c", "a">, "b" | "c">>,
  Expect<Equal<MyExclude<"a" | "b" | "c", "a" | "b">, "c">>,
  Expect<
    Equal<MyExclude<string | number | (() => void), Function>, string | number>
  >,
];

/* _____________ 다음 단계 _____________ */
/*
  > 다른 사람 풀이 보기: https://tsch.js.org/43/solutions
*/
