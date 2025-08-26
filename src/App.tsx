import Graf from "@components/Graf";
import Tape from "@components/Tape";
import GrafProvider from "@contexts/Diagram/providers";
import Button from "@components/Tape/Button";

function App() {
  return (
    <div className="w-full h-full flex p-2.5 gap-2.5 relative">
      {/* <div className="row-span-3 w-15 border-1 border-gray-400 rounded-2xl shadow-[0_4px_4px] shadow-gray-500 relative"></div> */}
      <div className="grow flex flex-col gap-2.5 max-w-full">
        <div className="h-12.5 border-1 border-gray-400 rounded-2xl shadow-[0_4px_4px] shadow-gray-500 relative"></div>
        <div className="grow border-1 border-gray-400 rounded-2xl inset-shadow-[0_4px_4px] shadow-gray-500 relative overflow-hidden">
          <GrafProvider>
            <Graf />
          </GrafProvider>
        </div>
        <div className="h-50 border-1 border-gray-400 rounded-2xl shadow-[0_4px_4px] shadow-gray-500 relative flex flex-col">
          <div className="grow flex justify-center items-center relative px-2.5 max-w-full">
            <Tape />
          </div>
          <div className="h-min flex justify-center gap-2.5 p-2.5">
            <Button type="previous" />
            <Button type="pause" />
            <Button type="play" />
            <Button type="stop" />
            <Button type="next" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
