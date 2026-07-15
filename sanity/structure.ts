import type {StructureResolver} from 'sanity/structure'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
    S.list()
        .title('Quản lý nội dung')
        .items([
            // Tiếng Việt Group
            S.listItem()
                .title('🇻🇳 Tiếng Việt')
                .child(
                    S.list()
                        .title('Nội dung Tiếng Việt')
                        .items([
                            S.listItem()
                                .title('Sản phẩm')
                                .schemaType('product')
                                .child(S.documentList().title('Sản phẩm (VI)').filter('_type == "product" && language == "vi"')),
                            S.listItem()
                                .title('Danh mục sản phẩm')
                                .schemaType('category')
                                .child(S.documentList().title('Danh mục (VI)').filter('_type == "category" && language == "vi"')),
                            S.listItem()
                                .title('Bộ sưu tập')
                                .schemaType('collection')
                                .child(S.documentList().title('Bộ sưu tập (VI)').filter('_type == "collection" && language == "vi"')),
                            S.listItem()
                                .title('Bài viết (Blog)')
                                .schemaType('post')
                                .child(S.documentList().title('Bài viết (VI)').filter('_type == "post" && language == "vi"')),
                            S.divider(),
                            S.listItem()
                                .title('Cài đặt Trang chủ')
                                .schemaType('homePage')
                                .child(S.documentList().title('Trang chủ (VI)').filter('_type == "homePage" && language == "vi"')),
                            S.listItem()
                                .title('Cài đặt Trang sản phẩm')
                                .schemaType('productPage')
                                .child(S.documentList().title('Trang sản phẩm (VI)').filter('_type == "productPage" && language == "vi"')),
                            S.listItem()
                                .title('Cài đặt Footer')
                                .schemaType('footerSettings')
                                .child(S.documentList().title('Footer (VI)').filter('_type == "footerSettings" && language == "vi"')),
                        ])
                ),

            // English Group
            S.listItem()
                .title('🇺🇸 English')
                .child(
                    S.list()
                        .title('English Content')
                        .items([
                            S.listItem()
                                .title('Products')
                                .schemaType('product')
                                .child(S.documentList().title('Products (EN)').filter('_type == "product" && language == "en"')),
                            S.listItem()
                                .title('Categories')
                                .schemaType('category')
                                .child(S.documentList().title('Categories (EN)').filter('_type == "category" && language == "en"')),
                            S.listItem()
                                .title('Collections')
                                .schemaType('collection')
                                .child(S.documentList().title('Collections (EN)').filter('_type == "collection" && language == "en"')),
                            S.listItem()
                                .title('Posts (Blog)')
                                .schemaType('post')
                                .child(S.documentList().title('Posts (EN)').filter('_type == "post" && language == "en"')),
                            S.divider(),
                            S.listItem()
                                .title('Home Page Settings')
                                .schemaType('homePage')
                                .child(S.documentList().title('Home Page (EN)').filter('_type == "homePage" && language == "en"')),
                            S.listItem()
                                .title('Product Page Settings')
                                .schemaType('productPage')
                                .child(S.documentList().title('Product Page (EN)').filter('_type == "productPage" && language == "en"')),
                            S.listItem()
                                .title('Footer Settings')
                                .schemaType('footerSettings')
                                .child(S.documentList().title('Footer (EN)').filter('_type == "footerSettings" && language == "en"')),
                        ])
                ),

            S.divider(),

            // Keep other system types or non-i18n documents visible
            ...S.documentTypeListItems().filter(
                (listItem) => !['product', 'category', 'collection', 'post', 'homePage', 'productPage', 'footerSettings'].includes(listItem.getId()!)
            )
        ])
