import type { IrreversibleMigration, MigrationContext } from '../migration-types';

export class RemoveResolvableAllowFallbackColumn1772444191000 implements IrreversibleMigration {
	async up({ schemaBuilder: { dropColumns } }: MigrationContext) {
		await dropColumns('credentials_entity', ['resolvableAllowFallback']);
	}
}
