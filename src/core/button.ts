import { ComponentType, ItemType } from "@utils";
import { ItemSlotSource } from "sandstone/commands";

export class Button {
	public slot: ItemSlotSource;
	public components: ComponentType;
	public count: number;
	public icon: ItemType;
	public onClick?: () => void;

	constructor(slot: ItemSlotSource, icon: ItemType, components: ComponentType, onClick?: () => void, count: number = 1) {
		this.onClick = onClick;
		this.slot = slot;
		this.count = count;
		this.icon = icon;

		this.components = components;
	}
}