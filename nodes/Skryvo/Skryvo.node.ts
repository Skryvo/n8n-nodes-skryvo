import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { articleFields, articleOperations } from './resources/article';
import {
	accountOperations,
	brandFields,
	brandOperations,
	calendarFields,
	calendarOperations,
	channelOperations,
	contentFields,
	contentOperations,
	pictureFields,
	pictureOperations,
	resultsFields,
	resultsOperations,
} from './resources/other';
import { postFields, postOperations } from './resources/post';
import { BASE_URL } from './shared';

export class Skryvo implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Skryvo',
		name: 'skryvo',
		icon: { light: 'file:../../icons/skryvo.svg', dark: 'file:../../icons/skryvo.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Write, design and schedule your social posts in your brand\'s voice, and write fact-checked articles and publish them to your blog',
		defaults: { name: 'Skryvo' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'skryvoApi', required: true }],
		requestDefaults: {
			baseURL: BASE_URL,
			headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				default: 'post',
				options: [
					{ name: 'Account', value: 'account' },
					{ name: 'Article', value: 'article' },
					{ name: 'Brand', value: 'brand' },
					{ name: 'Calendar', value: 'calendar' },
					{ name: 'Channel', value: 'channel' },
					{ name: 'Content', value: 'content' },
					{ name: 'Picture', value: 'picture' },
					{ name: 'Post', value: 'post' },
					{ name: 'Result', value: 'results' },
				],
			},
			accountOperations,
			articleOperations,
			brandOperations,
			calendarOperations,
			channelOperations,
			contentOperations,
			pictureOperations,
			postOperations,
			resultsOperations,
			...articleFields,
			...brandFields,
			...calendarFields,
			...contentFields,
			...pictureFields,
			...postFields,
			...resultsFields,
		],
	};
}
