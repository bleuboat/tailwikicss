import { useEffect, useState } from "react";
import Button from "./Button";
import EditArea from "./EditArea";
import Textarea from "./Textarea";
import { build } from "../build";

export default function App() {
  const defaultInput = localStorage.getItem("source")!;
  const defaultOutput = "";
  const defaultMinifyCSS = !!localStorage.getItem("minify-css")!;
  const defaultOnlyCSS = !!localStorage.getItem("only-css")!;

  const [input, setInput] = useState(defaultInput);
  const [output, setOutput] = useState(defaultOutput);
  const [minifyCSS, setMinifyCSS] = useState(defaultMinifyCSS);
  const [onlyCSS, setOnlyCSS] = useState(defaultOnlyCSS);

  useEffect(() => {
    build(defaultInput, defaultMinifyCSS, defaultOnlyCSS, setOutput);
  }, [defaultInput, defaultMinifyCSS, defaultOnlyCSS]);
  return (
    <div className="text-body flex flex-col h-[100vh] px-2 pb-2">
      <div className="w-full flex justify-between items-center">
        <span className="text-[2rem] font-bold">Tailwiki CSS</span>
        <Button data-clipboard-text={output}>复制代码</Button>
      </div>
      <div className="flex-1 flex flex-wrap gap-2">
        <EditArea>
          输入：
          <Textarea
            value={input}
            onChange={async (e) => {
              const newInput = e.target.value;
              setInput(newInput);
              localStorage.setItem("source", newInput);
              await build(newInput, minifyCSS, onlyCSS, setOutput);
            }}
            placeholder="在此输入页面代码……"
          />
        </EditArea>
        <EditArea>
          <div className="flex gap-1">
            <span className="flex-1">输出：</span>
            <label className="contents">
              <input
                type="checkbox"
                checked={minifyCSS}
                onChange={async (e) => {
                  const newMinifyCSS = e.target.checked;
                  setMinifyCSS(newMinifyCSS);
                  localStorage.setItem("minify-css", newMinifyCSS ? "1" : "");
                  await build(input, newMinifyCSS, onlyCSS, setOutput);
                }}
              />
              最小化 CSS
            </label>
            <label className="contents">
              <input
                type="checkbox"
                checked={onlyCSS}
                onChange={async (e) => {
                  const newOnlyCSS = e.target.checked;
                  setOnlyCSS(newOnlyCSS);
                  localStorage.setItem("only-css", newOnlyCSS ? "1" : "");
                  await build(input, minifyCSS, newOnlyCSS, setOutput);
                }}
              />
              仅输出 CSS
            </label>
          </div>
          <Textarea value={output} readOnly />
        </EditArea>
      </div>
    </div>
  );
}
