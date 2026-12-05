import { useEffect, useState } from "react";
import Button from "./Button";
import EditArea from "./EditArea";
import Textarea from "./Textarea";
import { build } from "../build";

export default function App() {
  const [input, setInput] = useState(localStorage.getItem("source")!);
  const [output, setOutput] = useState("");
  const [minifyCSS, setMinifyCSS] = useState(!!localStorage.getItem("minify-css")!);
  const [onlyCSS, setOnlyCSS] = useState(!!localStorage.getItem("only-css")!);

  useEffect(() => {
    const timer = setTimeout(() => {
      build(input, minifyCSS, onlyCSS, setOutput);
    }, 100);
    return () => clearTimeout(timer);
  }, [input, minifyCSS, onlyCSS]);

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
            onChange={(e) => {
              const newInput = e.target.value;
              setInput(newInput);
              localStorage.setItem("source", newInput);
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
                onChange={(e) => {
                  const newMinifyCSS = e.target.checked;
                  setMinifyCSS(newMinifyCSS);
                  localStorage.setItem("minify-css", newMinifyCSS ? "1" : "");
                }}
              />
              最小化 CSS
            </label>
            <label className="contents">
              <input
                type="checkbox"
                checked={onlyCSS}
                onChange={(e) => {
                  const newOnlyCSS = e.target.checked;
                  setOnlyCSS(newOnlyCSS);
                  localStorage.setItem("only-css", newOnlyCSS ? "1" : "");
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
