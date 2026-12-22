import { _, Data, DataPointClass, defaultNamespace, execute, functionCmd, item, ItemPredicate, kill, Label, LabelClass, MCFunction, MCFunctionClass, Objective, raw, rel, Score, Selector, summon } from "sandstone";
import { Button } from "@core/button";
import { Page } from "@core/page";
import { ItemType, NAMESPACE, asId } from "@utils";
import { FinalCommandOutput } from "sandstone/commands";

type GuiOptions = {
	score?: Score,
	id?: string,
	verbose?: boolean
};

export class Gui {
	private isOpen: Score;
	public pageId: Score;

	private displayName: string;
	public id: string;

	public folder = '__lib/gui';

	private click: MCFunctionClass;

	private itemHolder = Selector('@e', {
		type: 'chest_minecart',
		tag: 'this',
		limit: 1,
		sort: 'nearest'
	});
	public clickedItem = Data('entity', this.itemHolder).select('Items[0]');

	private refresh: MCFunctionClass;

	public constructor(displayName: string, options?: GuiOptions) {
		this.displayName = displayName;
		this.id = options?.id ?? asId(this.displayName);
		this.isOpen = options?.score ?? Objective.create(this.id)('@s');
		this.pageId = Objective.create(`${this.id}.page`)('@s');


		this.folder += ('/' + this.id);

		this.refresh = this.defRefresh();
		this.click = this.defClick();
		this.defWatch();


	}

	private defRefresh() {
		return MCFunction(this.folder + '/refresh', () => {
			const pageId = 'pageId';
			const temp = Data('storage', `${NAMESPACE}:__lib`, `temp`);

			temp.select(pageId).set(this.pageId);

			const find = MCFunction(this.folder + '/refresh/find', () => {
				raw(`$function ${NAMESPACE}:${this.folder}/pages/$(${pageId})/place`);
			});

			functionCmd(find, 'with', temp);
		});
	}

	private defWatch(): MCFunctionClass {
		return MCFunction(this.folder + '/watch', () => {
			execute.as('@a').at('@s').run(() => _.if(this.isOpen, () => {
				const isGuiBtn = ItemPredicate('stone_pickaxe').match('custom_data', {
					[NAMESPACE]: {
						[this.id]: {
							gui: true
						}
					}
				})
				execute.if.items.entity('@s', 'player.cursor', isGuiBtn).run(() => {
					this.preProcessClick();
					this.postProcessClick();
				});
			}));
		}, { runEveryTick: true });
	}

	private preProcessClick() {
		summon('chest_minecart', rel(0, 0, 0), { Invulnerable: true, Tags: ['this'] });

		item.replace.entity(this.itemHolder, 'container.0').from.entity('@s', 'player.cursor');
		this.clickedItem = Data('entity', this.itemHolder).select('Items[0]');
		this.click();
	}

	private postProcessClick() {
		kill(this.itemHolder);
		this.refresh();

	}

	private defClick(): MCFunctionClass {
		return MCFunction(this.folder + '/click');
	}

	public newPage(buttons: Button[] = [], filler: ItemType = "black_stained_glass_pane"): Page {
		const p = new Page(this, buttons, filler);

		this.click.push(() => {
			_.if(this.pageId['=='](p.id), () => {
				p.runFromButton(this.clickedItem);
			});
		});

		return p;
	}
}

