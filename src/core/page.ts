import { Button } from "@core/button";
import { Gui } from "@core/gui";
import { _, Data, DataPointClass, execute, functionCmd, item, ItemPredicate, kill, MCFunction, NBT, NonEmptyString, raw, rel, Selector, summon, Variable } from "sandstone";
import { ItemType, NAMESPACE } from "@utils";

export class Page {
	public readonly id: number;
	public readonly buttons: Button[];
	public filler: ItemType;
	public gui: Gui;

	private static nextId = 0;

	constructor(gui: Gui, buttons: Button[], filler: ItemType) {
		this.buttons = buttons;
		this.filler = filler;
		this.id = Page.nextId++;
		this.gui = gui;

		this.placeFromScore();
		this.placeFunctions();
		this.runFunctions();
	}

	public switch() {
		this.gui.pageId.set(this.id);
	}

	private pageFnNames(i: number | string, context: 'place' | 'click') {
		return `${this.gui.folder}/pages/${this.id}/${context}/${i}`;
	}

	private placeFromScore() {
		return MCFunction(this.gui.folder + `/pages/${this.id}/place`, () => {
			for (let i = 0; i < this.buttons.length; i++) {
				functionCmd(`${NAMESPACE}:${this.pageFnNames(i, 'place')}` as NonEmptyString);
			}
		})
	}

	private placeFunctions() {
		for (let i = 0; i < this.buttons.length; i++) {
			const btn = this.buttons[i];
			MCFunction(this.pageFnNames(i, 'place'), () => {
				item.fill.entity('@s', btn.slot).with('stone_pickaxe', btn.components, btn.count);
			})
		}
	}

	public runFromButton(button: DataPointClass) {
		const data = button.select(`custom_data.${this.gui.id}`);

		const run = MCFunction(this.gui.folder + '/click/run', () => {
			raw(`$function ${NAMESPACE}:${this.pageFnNames('$(id)', 'click')}`);
		}, { onConflict: 'ignore' });
		functionCmd(run, 'with', data);
	}

	private runFunctions() {
		for (let i = 0; i < this.buttons.length; i++) {
			MCFunction(this.pageFnNames(i, 'click'), () => {
				const btn = ItemPredicate('stone_pickaxe').match('custom_data', {
					[NAMESPACE]: {
						[this.gui.id]: {
							button: { id: NBT.byte(i) },
							gui: true
						}
					}
				});

				const onClick = this.buttons[i].onClick;
				if (onClick) execute.if.items.entity('@s', 'player.cursor', btn).run(onClick);
			});
		}
	}
}