import type { Schema, Struct } from '@strapi/strapi';

export interface BlogDetailsRichText extends Struct.ComponentSchema {
  collectionName: 'components_blog_details_rich_texts';
  info: {
    displayName: 'richText';
  };
  attributes: {
    content: Schema.Attribute.Blocks;
  };
}

export interface BlogDetailsVideoBlock extends Struct.ComponentSchema {
  collectionName: 'components_blog_details_video_blocks';
  info: {
    displayName: 'videoBlock';
  };
  attributes: {
    video: Schema.Attribute.Media<'images' | 'videos', true>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'blog-details.rich-text': BlogDetailsRichText;
      'blog-details.video-block': BlogDetailsVideoBlock;
    }
  }
}
