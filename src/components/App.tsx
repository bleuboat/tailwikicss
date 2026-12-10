import { useEffect, useState } from "react";
import Button from "./Button";
import EditArea from "./EditArea";
import Textarea from "./Textarea";
import { build, type style } from "../build";
import ClipboardJS from "clipboard";

const DATA_REGEX =
  /\n\n\[\[div style="display:none" tailwikicss-data\]\]\n\[\[code\]\](.*?)\[\[\/code\]\]\n\[\[\/div\]\]$/;

export default function App() {
  const [input, setInput] = useState(localStorage.getItem("source")!);
  const [output, setOutput] = useState("");

  const [minifyCSS, setMinifyCSS] = useState(!!localStorage.getItem("minify-css")!);
  const [onlyCSS, setOnlyCSS] = useState(!!localStorage.getItem("only-css")!);

  const [styles, setStyles] = useState<style[]>(JSON.parse(localStorage.getItem("styles")!));
  const [currentIndex, setCurrentIndex] = useState<number | undefined>();

  useEffect(() => {
    localStorage.setItem("source", input);
    localStorage.setItem("minify-css", minifyCSS ? "1" : "");
    localStorage.setItem("only-css", onlyCSS ? "1" : "");
    localStorage.setItem("styles", JSON.stringify(styles));
    const timer = setTimeout(async () => {
      setOutput(
        await build(input, minifyCSS, onlyCSS, styles).catch(
          (e: Error) => `${e.name}: ${e.message}`,
        ),
      );
    }, 100);
    return () => clearTimeout(timer);
  }, [input, minifyCSS, onlyCSS, styles]);

  return (
    <div className="text-body flex flex-col h-[100vh] px-2 pb-2">
      <div className="w-full flex justify-between items-center">
        <h1 className="text-[2rem] font-bold">Tailwiki CSS</h1>
        <Button
          onClick={() => {
            ClipboardJS.copy(output);
          }}
        >
          复制代码
        </Button>
      </div>

      <div className="flex-1 flex flex-wrap gap-2">
        <EditArea>
          <h2>输入：</h2>
          <Textarea
            className="flex-1"
            value={input}
            onChange={(e) => {
              let newInput = e.target.value;
              const dataJson = newInput.match(DATA_REGEX);
              if (dataJson) {
                const data: string[] = JSON.parse(dataJson[1]);
                setStyles(
                  data.map((style) => {
                    const [name, ...value] = style.split(" ");
                    return { name, value: value.join(" ") };
                  }),
                );
                newInput = newInput.replace(DATA_REGEX, "");
              }
              setInput(newInput);
            }}
            placeholder="在此输入页面代码……"
          />
        </EditArea>

        <EditArea>
          <div className="flex gap-1">
            <h2 className="flex-1">输出：</h2>
            <label className="contents">
              <input
                type="checkbox"
                checked={minifyCSS}
                onChange={(e) => setMinifyCSS(e.target.checked)}
              />
              最小化 CSS
            </label>
            <label className="contents">
              <input
                type="checkbox"
                checked={onlyCSS}
                onChange={(e) => setOnlyCSS(e.target.checked)}
              />
              仅输出 CSS
            </label>
          </div>
          <Textarea className="flex-1" value={output} readOnly />
        </EditArea>

        <EditArea className="gap-1 max-w-full">
          <h2>自定义样式：</h2>
          <div className="flex overflow-x-auto">
            {styles.map(({ name }, index) => (
              <Button
                className={`py-1! gap-1 whitespace-nowrap ${index === currentIndex ? " bg-stone-200! hover:bg-stone-300!" : ""}`}
                key={index}
                onClick={() => setCurrentIndex(index)}
              >
                {name}
                <a
                  className="leading-none hover:bg-stone-200 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!confirm("确定要删除吗？此操作无法撤回")) return;
                    let newIndex: number | undefined;
                    if (currentIndex === undefined) {
                    } else if (currentIndex < index) {
                      newIndex = currentIndex;
                    } else if (currentIndex > index) {
                      newIndex = currentIndex - 1;
                    }
                    setStyles(styles.filter((_, i) => i !== index));
                    setCurrentIndex(newIndex);
                  }}
                >
                  ×
                </a>
              </Button>
            ))}
            <Button
              className="py-1!"
              onClick={() => {
                const names = styles.map(({ name }) => name);
                let newId = 1;
                for (; names.includes(`untitled-${newId}`); newId++) {}
                setStyles([
                  ...styles,
                  {
                    name: `untitled-${newId}`,
                    value: "",
                  },
                ]);
                setCurrentIndex(styles.length);
              }}
            >
              +
            </Button>
          </div>
          {currentIndex === undefined ? (
            <>
              <Textarea
                value=""
                className="h-6"
                placeholder={`当前不可编辑，请先${styles.length > 0 ? "选择一个样式或" : ""}点击上方按钮”+“创建新样式`}
                readOnly
              />
              <Textarea value="" className="flex-1" placeholder="" readOnly />
            </>
          ) : (
            <>
              <Textarea
                className="h-6"
                value={styles[currentIndex].name}
                placeholder="样式名称"
                onChange={(e) => {
                  const newStyles = styles.map(({ name, value }) => ({ name, value }));
                  newStyles[currentIndex].name = e.target.value.replaceAll(/\s/g, "");
                  setStyles(newStyles);
                }}
              />
              <Textarea
                className="flex-1"
                value={styles[currentIndex].value}
                placeholder="样式代码"
                onChange={(e) => {
                  const newStyles = styles.map(({ name, value }) => ({ name, value }));
                  newStyles[currentIndex].value = e.target.value;
                  setStyles(newStyles);
                }}
              />
            </>
          )}
        </EditArea>
      </div>
    </div>
  );
}
