import PrimaryButton from "./components/primaryButton"
import SecondaryButton from "./components/secondaryButton"

function App() {
  return (
    <div className="bg-gray-500 w-[95%] rounded-lg">
      <h1 className="py-2 my-5">Go-Languages Tests</h1>
      <PrimaryButton text="MyButton" linkto="/languages" />
      <SecondaryButton text="MyButton2" linkto="/languages" />
    </div>
  )
}

export default App