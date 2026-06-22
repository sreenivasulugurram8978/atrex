'use strict';

var decorators = require('*/cartridge/models/product/decorators/index');
var promotionCache = require('*/cartridge/scripts/util/promotionCache');
var ProductSearchModel = require('dw/catalog/ProductSearchModel');
var Site = require('dw/system/Site');

/**
 * Get product search hit for a given product
 * @param {dw.catalog.Product} apiProduct - Product instance returned from the API
 * @returns {dw.catalog.ProductSearchHit} - product search hit for a given product
 */
function getProductSearchHit(apiProduct) {
    var searchModel = new ProductSearchModel();
    searchModel.setSearchPhrase(apiProduct.ID);
    searchModel.search();

    if (searchModel.count === 0) {
        searchModel.setSearchPhrase(apiProduct.ID.replace(/-/g, ' '));
        searchModel.search();
    }

    var hit = searchModel.getProductSearchHit(apiProduct);
    var productsHits = searchModel.getProductSearchHits();
    if (!hit && productsHits && productsHits.hasNext()) { // This check is required to avoid java.util.NoSuchElementException
        var tempHit = productsHits.next();
        if (tempHit.firstRepresentedProductID === apiProduct.ID) {
            hit = tempHit;
        }
    }
    return hit;
}

/**
 * Base product tile model overridden to decorate product tile with promotion callout messages
 * Promotion callout messages display on product tile if site preference enablePromoCalloutMessagesProductTile is enabled
 * @param {Object} product - Product Model to be decorated
 * @param {dw.catalog.Product} apiProduct - Product information returned by the script API
 * @param {string} productType - Product type information
 *
 * @returns {Object} - Decorated product model
 */
module.exports = function productTile(product, apiProduct, productType) {
    var productSearchHit = getProductSearchHit(apiProduct);
    decorators.base(product, apiProduct, productType);
    decorators.images(product, apiProduct, { types: ['medium'], quantity: 'single' });
    decorators.ratings(product);
    // Added productSearchHit check to avoid errors in logs
    if (productSearchHit) {
        decorators.searchPrice(product, productSearchHit, promotionCache.promotions, getProductSearchHit);
        decorators.searchVariationAttributes(product, productSearchHit);
    }

    var enablePromoCalloutMessagesProductTile = Site.getCurrent().getCustomPreferenceValue('enablePromoCalloutMessagesProductTile');
    if (enablePromoCalloutMessagesProductTile !== null && enablePromoCalloutMessagesProductTile) {
        var PromotionMgr = require('dw/campaign/PromotionMgr');
        var promotions = PromotionMgr.activeCustomerPromotions.getProductPromotions(apiProduct);
        decorators.promotions(product, promotions);
    }
    return product;
};

