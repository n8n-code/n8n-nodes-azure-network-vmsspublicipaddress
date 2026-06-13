import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureNetworkVmsspublicipaddressApi implements ICredentialType {
        name = 'N8nDevAzureNetworkVmsspublicipaddressApi';

        displayName = 'Azure Network Vmsspublicipaddress API';

        icon: Icon = { light: 'file:../nodes/AzureNetworkVmsspublicipaddress/azure-network-vmsspublicipaddress.png', dark: 'file:../nodes/AzureNetworkVmsspublicipaddress/azure-network-vmsspublicipaddress.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Network Vmsspublicipaddress API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
