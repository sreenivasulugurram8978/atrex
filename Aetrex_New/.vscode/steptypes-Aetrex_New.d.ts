
declare global {

		interface JobExecutionParameters {
			/** Download files form WebDAV. 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#5) */
			'custom.CSComponents.WebDAVDownload': Readonly<{
				/** Filename in WebDav location */
				'SourceFilePattern': string,
				/** Source folder path in WebDav instance */
				'SourceFolder': string,
				/** Target folder path in CURRENT instance */
				'TargetFolder': string,
				/**  */
				'ServiceID'?: string,
				/** If set to true, remove each file after a successful download */
				'DeleteRemoteFiles'?: boolean,
				/** No files found exit code */
				'NoFileFoundStatus'?: 'OK' | 'ERROR',
				/** Mark the step as disabled. This will skip the step and returns a OK status */
				'IsDisabled'?: boolean}>;
			/** Delete files form directory. 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#88) */
			'custom.CSComponents.DeleteFiles': Readonly<{
				/** File pattern (Regular Expression) */
				'FilePattern'?: string,
				/** Source folder path */
				'SourceFolder': string,
				/** Target files that are a certain number of days old */
				'FileDaysOld'?: string,
				/** No files found exit code */
				'NoFileFoundStatus'?: 'OK' | 'ERROR',
				/** Mark the step as disabled. This will skip the step and returns a OK status */
				'IsDisabled'?: boolean}>;
			/** Copy or move files from one directory to another. 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#157) */
			'custom.CSComponents.MoveFiles': Readonly<{
				/** File pattern (Regular Expression) */
				'FilePattern'?: string,
				/** Source folder path */
				'SourceFolder': string,
				/** Target folder path */
				'TargetFolder': string,
				/** If NOT checked, source files will be DELETED. Use with care! */
				'CopyOnly'?: boolean,
				/** If checked, existing files in target folder will be overwritten. */
				'Overwrite'?: boolean,
				/** No files found exit code */
				'NoFileFoundStatus'?: 'OK' | 'ERROR',
				/** Mark the step as disabled. This will skip the step and returns a OK status */
				'IsDisabled'?: boolean}>;
			/** Rename a SINGLE file. 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#238) */
			'custom.CSComponents.RenameFile': Readonly<{
				/** File pattern (Regular Expression) WILL only operate on first match. */
				'FilePattern'?: string,
				/** Source folder path */
				'SourceFolder': string,
				/** Target folder path */
				'TargetFolder': string,
				/** Target File name */
				'TargetFilename': string,
				/** If checked, source file will be DELETED. Use with care! */
				'DeleteSource'?: boolean,
				/** If checked, existing files in target folder will be overwritten. */
				'Overwrite'?: boolean,
				/** No files found exit code */
				'NoFileFoundStatus'?: 'OK' | 'ERROR',
				/** Mark the step as disabled. This will skip the step and returns a OK status */
				'IsDisabled'?: boolean}>;
			/** Download files from an (S)FTP server 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#327) */
			'custom.CSComponents.FtpDownload': Readonly<{}>;
			/** Upload files to an (S)FTP server 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#408) */
			'custom.CSComponents.FtpUpload': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#489) */
			'custom.CSComponents.TimeSlotCondition': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#535) */
			'custom.CSComponents.ExportABTests': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#595) */
			'custom.CSComponents.ExportCatalog': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#724) */
			'custom.CSComponents.ExportContent': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#822) */
			'custom.CSComponents.ExportCouponCodes': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#889) */
			'custom.CSComponents.ExportCoupons': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#956) */
			'custom.CSComponents.ExportCustomerGroups': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#1023) */
			'custom.CSComponents.ExportCustomerList': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#1097) */
			'custom.CSComponents.ExportCustomers': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#1164) */
			'custom.CSComponents.ExportCustomObjects': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#1238) */
			'custom.CSComponents.ExportGiftCertificates': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#1305) */
			'custom.CSComponents.ExportInventoryLists': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#1372) */
			'custom.CSComponents.ExportMetaData': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#1470) */
			'custom.CSComponents.ExportOrders': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#1559) */
			'custom.CSComponents.ExportPriceAdjustmentLimits': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#1619) */
			'custom.CSComponents.ExportPriceBooks': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#1686) */
			'custom.CSComponents.ExportProductLists': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#1753) */
			'custom.CSComponents.ExportPromotions': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#1813) */
			'custom.CSComponents.ExportShippingMethods': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#1873) */
			'custom.CSComponents.ExportSlots': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#1933) */
			'custom.CSComponents.ExportSourceCodes': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#2000) */
			'custom.CSComponents.ExportStores': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#2067) */
			'custom.CSComponents.ImportABTests': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#2182) */
			'custom.CSComponents.ImportActiveData': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#2281) */
			'custom.CSComponents.ImportContent': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#2403) */
			'custom.CSComponents.ImportCoupons': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#2518) */
			'custom.CSComponents.ImportCustomerGroups': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#2633) */
			'custom.CSComponents.ImportCustomerList': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#2748) */
			'custom.CSComponents.ImportCustomers': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#2863) */
			'custom.CSComponents.ImportCustomObjects': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#2978) */
			'custom.CSComponents.ImportGiftCertificates': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#3093) */
			'custom.CSComponents.ImportInventoryLists': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#3208) */
			'custom.CSComponents.ImportKeyValueMapping': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#3337) */
			'custom.CSComponents.ImportPriceAdjustmentLimits': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#3452) */
			'custom.CSComponents.ImportProductLists': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#3567) */
			'custom.CSComponents.ImportPromotions': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#3682) */
			'custom.CSComponents.ImportShippingMethods': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#3797) */
			'custom.CSComponents.ImportSlots': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#3912) */
			'custom.CSComponents.ImportSourceCodes': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#4027) */
			'custom.CSComponents.ImportStores': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/bc_job_components/steptypes.json#4142) */
			'custom.CSComponents.ImportTaxTable': Readonly<{}>;
			/** Loads Global-e AppSettings 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_globale/steptypes.json#6) */
			'custom.GlobaleAppSettings': Readonly<{
				/** Disables running the job step. */
				'geDisableJobStep'?: boolean}>;
			/** Loads Global-e Countries 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_globale/steptypes.json#36) */
			'custom.GlobaleCountries': Readonly<{
				/** Disables running the job step. */
				'geDisableJobStep'?: boolean}>;
			/** Loads Global-e Country Coefficients 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_globale/steptypes.json#66) */
			'custom.GlobaleCountryCoefficients': Readonly<{
				/** Disables running the job step. */
				'geDisableJobStep'?: boolean}>;
			/** Loads Global-e Cultures 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_globale/steptypes.json#96) */
			'custom.GlobaleCultures': Readonly<{
				/** Disables running the job step. */
				'geDisableJobStep'?: boolean}>;
			/** Loads Global-e Currencies 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_globale/steptypes.json#126) */
			'custom.GlobaleCurrencies': Readonly<{
				/** Disables running the job step. */
				'geDisableJobStep'?: boolean}>;
			/** Loads Global-e Currency Rates 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_globale/steptypes.json#156) */
			'custom.GlobaleCurrencyRates': Readonly<{
				/** Disables running the job step. */
				'geDisableJobStep'?: boolean}>;
			/** Loads Global-e Rounding Rules 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_globale/steptypes.json#186) */
			'custom.GlobaleRoundingRules': Readonly<{
				/** Disables running the job step. */
				'geDisableJobStep'?: boolean}>;
			/** Loads Global-e Active Hub Details 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_globale/steptypes.json#216) */
			'custom.GlobaleActiveHubDetails': Readonly<{
				/** Disables running the job step. */
				'geDisableJobStep'?: boolean}>;
			/** Loads Recent Product Country S data 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_globale/steptypes.json#246) */
			'custom.GlobaleLoadRecentProductCountryS': Readonly<{}>;
			/** Sends the Order status update to Global-e 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_globale/steptypes.json#266) */
			'custom.GlobaleUpdateOrderStatus': Readonly<{
				/** Disables running the job step. */
				'geDisableJobStep'?: boolean}>;
			/** Sends the CreateOrderRefund request to Global-e 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_globale/steptypes.json#296) */
			'custom.GlobaleCreateOrderRefund': Readonly<{
				/** Disables running the job step. */
				'geDisableJobStep'?: boolean}>;
			/** Sends the UpdateOrderDispatchV2 request to Global-e 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_globale/steptypes.json#326) */
			'custom.GlobaleUpdateOrderDispatch': Readonly<{
				/** Disables running the job step. */
				'geDisableJobStep'?: boolean}>;
			/** Generates Catalog file and stores it in IMPEX/* folder 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_globale/steptypes.json#356) */
			'custom.GlobaleGenerateCatalogFeed': Readonly<{
				/** Disables running the job step. */
				'geDisableJobStep'?: boolean}>;
			/** Uploads generated Catalog file from IMPEX/* to Global-e SFTP folder 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_globale/steptypes.json#386) */
			'custom.GlobaleUploadCatalogFeed': Readonly<{
				/** Disables running the job step. */
				'geDisableJobStep'?: boolean}>;
			/** Generates Restricted Items file and stores it in IMPEX/* folder 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_globale/steptypes.json#416) */
			'custom.GlobaleGenerateRestrictedItemsFeed': Readonly<{
				/** Disables running the job step. */
				'geDisableJobStep'?: boolean}>;
			/** Uploads generated Restricted Items file from IMPEX/* to Global-e SFTP folder 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_globale/steptypes.json#446) */
			'custom.GlobaleUploadRestrictedItemsFeed': Readonly<{
				/** Disables running the job step. */
				'geDisableJobStep'?: boolean}>;
			/** Sends the UpdateRMA request to Global-e 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_globale/steptypes.json#476) */
			'custom.GlobaleUpdateRMA': Readonly<{
				/** Disables running the job step. */
				'geDisableJobStep'?: boolean}>;
			/** Generates Cache Price Books XML file and stores it in IMPEX/* folder 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_globale/steptypes.json#506) */
			'custom.GlobaleGenerateCachePriceBooksXML': Readonly<{
				/** Disables running the job step. */
				'geDisableJobStep'?: boolean}>;
			/** Communication Handlers Init, useful for developer to recreate communication handler configurations 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_handlerframework/steptypes.json#5) */
			'custom.CommunicationHandlers-Init': Readonly<{}>;
			/** Retrieve, process, and send JSON data to update order status 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_orderstatus/steptypes.json#5) */
			'custom.OrderStatusNotify': Readonly<{}>;
			/**  
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_ordervelocityengine/steptypes.json#5) */
			'custom.OrderVelocityEngine': Readonly<{}>;
			/** Checks previously ran chunk order export job for errors and surfaces them in the Business Manager 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_yotpo_sfra/steptypes.json#5) */
			'custom.Yotpo.JobErrorChecking': Readonly<{}>;
			/** Yotpo Cartridge - export and send orders to Yotpo's webservice. 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_yotpo_sfra/steptypes.json#33) */
			'custom.Yotpo.ExportOrdersJson': Readonly<{}>;
			/** Yotpo Cartridge - send customer loyalty data to Yotpo's webservice. 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_yotpo_sfra/steptypes.json#67) */
			'custom.Yotpo.LoyaltyCustomerExport': Readonly<{}>;
			/** Yotpo Cartridge - send order loyalty data to Yotpo's webservice. 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/int_yotpo_sfra/steptypes.json#101) */
			'custom.Yotpo.LoyaltyOrderExport': Readonly<{}>;
			/** Customer Export to csv file 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/org_aetrex/steptypes.json#4) */
			'custom.aetrex.GenerateCustomerFeed': Readonly<{
				/** Filename of the feed file */
				'FileName'?: string,
				/** Folder path for Customer feed, relative to IMPEX */
				'OutputFolder'?: string}>;
			/** posting the Orders data to the Northbeam API. 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/org_aetrex/steptypes.json#45) */
			'custom.northBeamApi': Readonly<{
				/** Days to pickup from. */
				'Days'?: string,
				/** No orders found exit code */
				'NoOrdersFoundStatus'?: 'OK' | 'ERROR'}>;
			/** Job through the products and updates badges 
			 * @source [definition](file:///c%3A/Users/SREGURRA/Desktop/Aetrex_New/aetrex/cartridges/org_aetrex/steptypes.json#89) */
			'custom.Product.Badges': Readonly<{}>;
		}



}
	export {};
