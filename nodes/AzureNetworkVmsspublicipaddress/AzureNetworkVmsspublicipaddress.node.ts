import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureNetworkVmsspublicipaddress implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Network Vmsspublicipaddress',
                name: 'N8nDevAzureNetworkVmsspublicipaddress',
                icon: { light: 'file:./azure-network-vmsspublicipaddress.png', dark: 'file:./azure-network-vmsspublicipaddress.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure Network Management API manages network resources via RESTful web services.',
                defaults: { name: 'Azure Network Vmsspublicipaddress' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureNetworkVmsspublicipaddressApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
