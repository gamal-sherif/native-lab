import {checkWorkspaceTypes,typecheckVersion} from "./typecheck";
self.onmessage=({data})=>{
  try { self.postMessage({issues:checkWorkspaceTypes(data.files),version:typecheckVersion}); }
  catch(e){self.postMessage({error:e instanceof Error?e.message:String(e)});}
};
