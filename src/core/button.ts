import { ComponentType } from "@utils";
import { ItemSlotSource } from "sandstone/commands";

export class Button {
	public slot: ItemSlotSource;
	public components: ComponentType;
	public count: number;

	public onClick: () => void;

	constructor(slot: ItemSlotSource, components: ComponentType, onClick: () => void, count: number) {
		this.onClick = onClick;
		this.slot = slot;
		this.components = components;
		this.count = count;
	}
}