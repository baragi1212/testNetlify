import { useState } from "react"
//화면에 영향을 주는 값이 변할 때
function App() {
  //let [현재값, 바뀌는값] = useState(처음값)
  //숫자 상태 - 카운트
  let [count, setCount] = useState(0);
  function increase(){
    setCount(count + 1);
  }
  function decrease(){
    setCount(count - 1);
  }
  //문자열 입력값 저장
  let [text, setText] = useState("")
  function handleChange(e){
    setText(e.target.value);
  }
  //다크모드
  let [isDark, setIsDark] = useState(false);
  function toggleMode(){
    setIsDark(!isDark);
  }
  return (
    <div className={isDark ? "dark" : "light"}>
      <section>
        <p>{count}</p>
        <button onClick={increase}>증가</button>
        <button onClick={decrease}>감소</button>
      </section>
      <section>
        <input onChange={handleChange} type="text" />
        <p>입력값 {text}</p>
      </section>
      <section>
        <button onClick={toggleMode}>버튼입니다.</button>
      </section>
    </div>
  )
}

export default App
