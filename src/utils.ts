import { defaultNamespace } from "sandstone";
import { give } from "sandstone"
import { ItemSourceCommand } from "sandstone/commands";

export const NAMESPACE = defaultNamespace.toString();

/**
 * Converts any user-facing name into a valid Minecraft identifier.
 *
 * Color codes and accents are removed, the string is lower-cased, spaces
 * become underscores and unsupported characters are stripped.
 */
export function asId(value: string): string {
	return value
		.replace(/§./g, '')
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.trim()
		.toLowerCase()
		.replace(/\s+/g, '_')
		.replace(/[^a-z0-9_.\-/]/g, '');
}


export type ItemType = Parameters<typeof give>[1]
export type ComponentType = Parameters<ItemSourceCommand<false>['with']>[1];