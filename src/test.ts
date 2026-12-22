import { Button } from "@core/button";
import { Gui } from "@core/gui";
import { say } from "sandstone";

const g = new Gui('Test Gui', { verbose: true });
const b = new Button('inventory.0', 'stone', { custom_name: 'name' }, () => { say('test'); }, 1);
g.newPage([b]);