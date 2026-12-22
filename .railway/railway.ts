import { defineRailway, project, service } from "railway/iac";
export default defineRailway(() => {
const web = service("web");
return project("ddca-850830", {
  resources: [web],
});
});
// s1
// p
