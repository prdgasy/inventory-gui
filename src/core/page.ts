import { Button } from "@core/button";
import { Gui } from "@core/gui";
import { _, Data, DataPointClass, execute, functionCmd, item, ItemPredicate, kill, MCFunction, NBT, raw, rel, Selector, summon, Variable } from "sandstone";
import { ItemType, NAMESPACE } from "@utils";

export class Page {
	private id: number;
	public readonly buttons: Button[];
	public filler: ItemType;
	public gui: Gui;

	private static nextId = 0;

	constructor(gui: Gui, buttons: Button[], filler: ItemType) {
		this.buttons = buttons;
		this.filler = filler;
		this.id = Page.nextId++;
		this.gui = gui;


		this.placeFunctions();
		this.runFunctions();
	}

	public findClickedBtn() {
		summon('chest_minecart', rel(0, 0, 0), { Invulnerable: true, Tags: ['this'] });
		const holder = Selector('@e', {
			type: 'chest_minecart',
			tag: 'this',
			limit: 1,
			sort: 'nearest'
		});

		item.replace.entity(holder, 'container.0').from.entity('@s', 'player.cursor');
		const clickedItem = Data('entity', holder).select('Items[0]');
		this.runFromButton(clickedItem);

		kill(holder);
	}



	private pageFnNames(i: number, context: 'place' | 'run') {
		return `${this.gui.folder}/pages/${this.id}/${context}/${i}`;
	}

	private placeFunctions() {
		for (let i = 0; i < this.buttons.length; i++) {
			const btn = this.buttons[i];
			MCFunction(this.pageFnNames(i, 'place'), () => {
				item.fill.entity('@s', btn.slot).with('stone_pickaxe', btn.components, btn.count);
			})
		}
	}

	private runFromButton(button: DataPointClass) {
		const data = button.select(`custom_data.${this.gui.id}`);

		const run = MCFunction(this.gui.folder + 'run', () => {
			raw(`$function ${NAMESPACE}:${this.gui.folder}/pages/${this.id}/$(id)`);
		}, { onConflict: 'ignore' });
		functionCmd(run, 'with', data);
	}

	private runFunctions() {
		for (let i = 0; i < this.buttons.length; i++) {
			MCFunction(this.pageFnNames(i, 'place'), () => {
				const btn = ItemPredicate('stone_pickaxe').match('custom_data', {
					[NAMESPACE]: { [this.gui.id]: { id: NBT.byte(i) } }
				});

				execute.if.items.entity('@s', 'player.cursor', btn).run(this.buttons[i].onClick);
			});
		}
	}
}