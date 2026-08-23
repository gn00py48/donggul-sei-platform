/**
 * `$` 로 시작하는 transient prop 이 실제 DOM 속성으로 새어나가는 것을 막는다.
 *
 * emotion 은 `styled.div` 처럼 **문자열 태그**일 때만 유효 HTML 속성인지 걸러준다.
 * `styled(Link)` 처럼 컴포넌트를 감쌌거나 `<Button as={Link}>` 로 렌더 대상을 바꾸면
 * 모든 prop 을 그대로 넘겨서 `$active` 같은 속성이 <a> 에 붙고
 * React 가 "Invalid attribute name" 에러를 뱉는다.
 *
 * 그런 컴포넌트에는 두 번째 인자로 이 옵션을 넘긴다.
 *   const TabLink = styled(Link, transientProps)<{ $active: boolean }>`…`
 */
export const transientProps = {
  shouldForwardProp: (prop: string) => !prop.startsWith('$'),
};
