// @vitest-environment jsdom
import {afterEach,expect,test,vi} from "vitest";
import {render,cleanup,screen,fireEvent,within} from "@testing-library/react";
import {TerminalDemo} from "../src/features/authored/demos/TerminalDemo";
import {LiveScenarios} from "../src/features/LiveScenarios";
import {Timeline} from "../src/components/Timeline";
import {Playground} from "../src/features/Playground";
import {WORKSPACE_KEY} from "../src/engines/workspaceFiles";
afterEach(()=>{cleanup();localStorage.clear();vi.restoreAllMocks()});
test("Command Prompt absolute home paths and case insensitive directories",()=>{
 const {container}=render(<TerminalDemo/>);
 const input=screen.getByLabelText("Terminal command input");
 for(const c of ["cd native-lab-projects","mkdir mobile-lab","cd mobile-lab","cd /d %USERPROFILE%\\NATIVE-LAB-PROJECTS"]){
  fireEvent.change(input,{target:{value:c}});fireEvent.submit(input.closest("form")!);
 }
 expect(container.querySelector(".authoredTerminalBar span")?.textContent).toBe("Command Prompt — C:\\Users\\you\\native-lab-projects");
});
test("request race only commits the latest issued result",()=>{
 const {container}=render(<LiveScenarios id="m08-l21"/>);
 fireEvent.click(screen.getByRole("button",{name:"Request A"}));fireEvent.click(screen.getByRole("button",{name:"Request B"}));
 fireEvent.click(screen.getByRole("button",{name:"Complete B"}));fireEvent.click(screen.getByRole("button",{name:"Complete A"}));
 expect(container.querySelector('svg[aria-label="Latest committed result B"]')).toBeTruthy();
});
test("key stability preserves drafts after reversing contacts",()=>{
 render(<LiveScenarios id="m04-l21"/>);
 fireEvent.change(screen.getByLabelText("Draft B"),{target:{value:"notes"}});
 fireEvent.click(screen.getByRole("button",{name:"Reverse rows"}));
 expect((screen.getByLabelText("Draft B") as HTMLInputElement).value).toBe("notes");
});
test("playground file creation, edit and saved workspace",()=>{
 render(<Playground/>);
 fireEvent.change(screen.getByLabelText("New file"),{target:{value:"util/report.ts"}});
 fireEvent.click(screen.getByRole("button",{name:"Add file"}));
 fireEvent.change(screen.getByLabelText("Edit code"),{target:{value:"export const result=3;"}});
 expect(JSON.parse(localStorage.getItem(WORKSPACE_KEY)!)["util/report.ts"]).toBe("export const result=3;");
 expect(screen.getByRole("button",{name:"Delete util/report.ts"})).toBeTruthy();
});
test("recorded replay can stop at selected source line and shows VM state",()=>{
 const frames=[{message:"L1 · declaration",line:1,file:"logic.ts",variables:{n:"1"},state:[],stack:[]},{message:"L2 · return",line:2,file:"logic.ts",variables:{n:"2"},state:["2"],stack:[]}];
 const {container}=render(<Timeline title="Replay" frames={frames.map(f=>f.message)} snapshots={frames} files={{"logic.ts":"let n=1;\nn=2;"}}/>);
 fireEvent.click(screen.getByRole("button",{name:"Toggle replay breakpoint at logic.ts 2"}));
 fireEvent.click(screen.getByRole("button",{name:"Continue to breakpoint"}));
 expect(container.querySelector(".activeLine")?.textContent).toContain("n=2;");
 expect(within(container.querySelector(".executionGraph") as HTMLElement).getByRole("img")).toBeTruthy();
});
