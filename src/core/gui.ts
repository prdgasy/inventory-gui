import { _, Data, defaultNamespace, execute, item, ItemPredicate, Label, LabelClass, MCFunction, MCFunctionClass, Objective, Score, Selector } from "sandstone";
import { Button } from "@core/button";
import { Page } from "@core/page";
import { ItemType, asId } from "@utils";

type GuiOptions = {
	score?: Score,
	id?: string,
	verbose?: boolean
};

export class Gui {
	private score: Score;
	private currentPage: Score;

	private pages: Page[] = [];

	private displayName: string;
	public id: string;

	private readonly click: MCFunctionClass = this.defClick();
	private readonly watch: MCFunctionClass = this.defWatch();

	public readonly folder = '__lib/gui';

	private constructor(displayName: string, options?: GuiOptions) {
		this.displayName = displayName;
		this.id = options?.id ?? asId(this.displayName);
		this.score = options?.score ?? Objective.create(this.id)('@s');
		this.currentPage = Objective.create(`${this.id}.page`)('@s');


		this.folder += '/' + this.id + '/';

		this.watch();
	}

	public create(displayName: string, options?: GuiOptions): Gui {
		return new Gui(displayName, options);
	}

	private defWatch(): MCFunctionClass {
		return MCFunction(this.folder + 'watch', () => {
			execute.as('@a').at('@s').run(() => _.if(this.score, () => {
				execute.if.items.entity('@s', 'player.cursor', 'stone_pickaxe').run(this.click);
			}));
		}, { runEveryTick: true });
	}

	private defClick(): MCFunctionClass {
		return MCFunction(this.folder + 'click', () => {
			for (let p = 0; p < this.pages.length; p++) {
				_.if(this.currentPage['=='](p), () => {
					this.pages[p].findClickedBtn();
				})
			}
		});
	}

	public newPage(buttons: Button[] = [], filler: ItemType = "black_stained_glass_pane"): Page {
		return new Page(this, buttons, filler);
	}
}

