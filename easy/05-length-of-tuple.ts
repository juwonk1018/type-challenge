/*
  18 - Length of Tuple
  --------------------
  난이도: easy · 태그: tuple · 출제: sinoon (@sinoon)

  ### 문제

  배열(튜플)을 받아 길이를 반환하는 제네릭 `Length<T>`를 구현하세요.

  예시:

  ```ts
  type tesla = ['tesla', 'model 3', 'model X', 'model Y']
  type spaceX = ['FALCON 9', 'FALCON HEAVY', 'DRAGON', 'STARSHIP', 'HUMAN SPACEFLIGHT']

  type teslaLength = Length<tesla>  // expected 4
  type spaceXLength = Length<spaceX> // expected 5
  ```

  > 원문: https://github.com/type-challenges/type-challenges/blob/main/questions/00018-easy-tuple-length/README.md
*/

/* _____________ 여기에 코드 작성 _____________ */

// T에 어떤 값을 넣었을 때 error가 발생하게 하려면, T 선언 시 extends로 범위를 막으면 된다.
// 이전에는 eqaul 뒤에서 T extends readonly any[]를 해서 틀렸었음.

type Length<T extends readonly any[]> = T extends { length: number }
  ? T["length"]
  : never;

/* _____________ 테스트 케이스 _____________ */
import type { Equal, Expect } from "@type-challenges/utils";

const tesla = ["tesla", "model 3", "model X", "model Y"] as const;
const spaceX = [
  "FALCON 9",
  "FALCON HEAVY",
  "DRAGON",
  "STARSHIP",
  "HUMAN SPACEFLIGHT",
] as const;

type cases = [
  Expect<Equal<Length<typeof tesla>, 4>>,
  Expect<Equal<Length<typeof spaceX>, 5>>,
  // @ts-expect-error
  Length<5>,
  // @ts-expect-error
  Length<"hello world">,
];

/* _____________ 다음 단계 _____________ */
/*
  > 다른 사람 풀이 보기: https://tsch.js.org/18/solutions
*/
