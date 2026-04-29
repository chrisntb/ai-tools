import { faker } from '@faker-js/faker';
import openApiSpec from '../../../slurm-openapi-full.json';

// Since the JSON is imported directly, let's cast it to a more generic structure
const spec: any = openApiSpec;

function resolveRef(ref: string) {
	if (!ref) return null;
	const parts = ref.replace('#/', '').split('/');
	let target = spec;
	for (const part of parts) {
		if (target[part] !== undefined) {
			target = target[part];
		} else {
			return null;
		}
	}
	return target;
}

function generateMockValue(property: any, keyName: string): any {
	if (property.$ref) {
		const resolved = resolveRef(property.$ref);
		if (resolved) {
			return generateMockFromSchema(resolved);
		}
		return null;
	}

	if (property.enum && property.enum.length > 0) {
		return faker.helpers.arrayElement(property.enum);
	}

	switch (property.type) {
		case 'string':
			// Custom heuristics for typical slurm fields
			if (keyName.includes('name') && !keyName.includes('hostname')) {
				return faker.string.alpha({ length: { min: 4, max: 10 } }) + '-' + faker.number.int({ max: 99 });
			}
			if (keyName.includes('hostname') || keyName.includes('address')) {
				return faker.internet.domainWord() + '-' + faker.number.int({ min: 1, max: 20 });
			}
			if (keyName.includes('time')) {
				return faker.date.recent().toISOString();
			}
			if (keyName.includes('state')) {
				return faker.helpers.arrayElement(['idle', 'allocated', 'down', 'drained', 'mixed']);
			}
			if (keyName.includes('architecture')) {
				return faker.helpers.arrayElement(['x86_64', 'arm64']);
			}
			if (keyName.includes('operating_system')) {
				return faker.helpers.arrayElement(['Linux/5.15.0-101-generic', 'Linux/6.5.0-14-generic']);
			}
			if (keyName.includes('reason')) {
				return faker.lorem.sentence();
			}
			if (keyName.includes('account')) {
				return faker.commerce.department().toLowerCase();
			}
			if (keyName.includes('user')) {
				return faker.internet.username();
			}
			if (keyName.includes('partition')) {
				return faker.helpers.arrayElement(['standard', 'compute', 'gpu', 'high-memory']);
			}
			return faker.lorem.word();

		case 'integer':
		case 'number':
			if (keyName.includes('cpus') || keyName.includes('cores')) {
				return faker.helpers.arrayElement([16, 32, 64, 128]);
			}
			if (keyName.includes('memory') || keyName.includes('disk')) {
				return faker.number.int({ min: 16000, max: 256000 });
			}
			if (keyName.includes('id')) {
				return faker.number.int({ min: 1000, max: 999999 });
			}
			return faker.number.int({ min: 0, max: 100 });

		case 'boolean':
			return faker.datatype.boolean();

		case 'array':
			const itemsCount = faker.number.int({ min: 0, max: 3 });
			const result = [];
			for (let i = 0; i < itemsCount; i++) {
				result.push(generateMockValue(property.items || {}, keyName));
			}
			return result;

		case 'object':
			if (property.properties) {
				return generateMockFromSchema(property);
			}
			return {};

		default:
			return null;
	}
}

function generateMockFromSchema(schema: any): any {
	if (!schema || (!schema.properties && !schema.$ref)) return {};

	if (schema.$ref) {
		schema = resolveRef(schema.$ref);
	}

	const mockObj: Record<string, any> = {};
	if (schema.properties) {
		for (const [key, propValue] of Object.entries(schema.properties)) {
			mockObj[key] = generateMockValue(propValue, key);
		}
	}
	return mockObj;
}

export function getMockEntityList(schemaName: string, count: number = 20): any[] {
	const schema = resolveRef(`#/components/schemas/${schemaName}`);
	if (!schema) {
		console.warn(`Schema ${schemaName} not found in OpenAPI spec.`);
		return [];
	}

	const list = [];
	for (let i = 0; i < count; i++) {
		// Ensure deterministic random seed if we re-fetch, but for mock purposes we just rely on faker
		faker.seed(1000 + i + schemaName.length);
		const entity = generateMockFromSchema(schema);
		if (schemaName === 'Node') {
			// small overrides for nicer names
			entity.hostname = `node-${String(i + 1).padStart(3, '0')}`;
			entity.name = entity.hostname;
		}
		if (schemaName === 'Job') {
			entity.job_id = 900000 + i;
			if (!entity.name) entity.name = `job_${i}`;
			entity.job_state = faker.helpers.arrayElement([
				'PENDING', 'RUNNING', 'COMPLETED', 'FAILED', 'CANCELLED'
			]);
		}
		if (schemaName === 'Partition') {
			const names = ['compute', 'standard', 'gpu', 'highmem', 'debug'];
			entity.name = names[i % names.length];
		}
		list.push(entity);
	}
	return list;
}

// Generate the stores / static lists once
export const mockNodes = getMockEntityList('Node', 15);
export const mockJobs = getMockEntityList('Job', 40);
export const mockPartitions = getMockEntityList('Partition', 5);
