import Card from './Card';

function App() {
  let name = "지수"
  let box = "바나나"
  return (
    <>
      <Card name="김지수"></Card>
      <Card name="둘리"></Card>
      <Card name="또치"></Card>
      {/* 
      1. 반드시 하나의 루트 태그로 감싸야 한다
      2. class 대신 className사용
      3. 표현식은 {}안에 써야한다
      4. 태그는 반드시 닫아야 한다
      <input/><br/><img/>
      5. 인라인 스타일은 객체로 전달, 속성명은 camelCase로 작성
      */}
      <div style={{fontSize: 25, backgroundColor:'red'}}>텍스트</div>
      <p className='hi'>안녕하세요</p>
      <p>{name}{box}</p>
      <img src="https://i.namu.wiki/i/Ez_jaIKVjq3BFUxtvXlv7r4CBxx77zcyzuDFHZJDa2YelsNj4zBFjsQj7OrCWP4kJTYuAwNzHKV8C5-Y5xFrHQ.webp" alt="" />
      <input type="text" />
    </>
  )
}
export default App
