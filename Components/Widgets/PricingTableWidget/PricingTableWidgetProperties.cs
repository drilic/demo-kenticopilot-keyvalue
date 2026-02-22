#if !SEPARATED_ADMIN
using DancingGoat.AdminComponents.FormComponents.PricingFeatureList;
#endif

using Kentico.PageBuilder.Web.Mvc;
using Kentico.Xperience.Admin.Base;
using Kentico.Xperience.Admin.Base.FormAnnotations;
using Kentico.Xperience.Admin.Websites.FormAnnotations;

namespace DancingGoat.Widgets
{
    /// <summary>
    /// Pricing table widget properties.
    /// </summary>
    public class PricingTableWidgetProperties : IWidgetProperties
    {
        /// <summary>
        /// Plan or tier title (e.g. "Pro Plan").
        /// </summary>
        [TextInputComponent(
            Label = "{$dancinggoat.pricingtablewidget.title.label$}",
            ExplanationText = "{$dancinggoat.pricingtablewidget.title.explanationtext$}",
            Order = 1)]
        public string Title { get; set; } = string.Empty;


        /// <summary>
        /// Short description shown below the title.
        /// </summary>
        [TextAreaComponent(
            Label = "{$dancinggoat.pricingtablewidget.description.label$}",
            ExplanationText = "{$dancinggoat.pricingtablewidget.description.explanationtext$}",
            Order = 2)]
        public string Description { get; set; } = string.Empty;


        /// <summary>
        /// Background color theme for the card.
        /// </summary>
        [DropDownComponent(
            Label = "{$dancinggoat.pricingtablewidget.backgroundcolor.label$}",
            Options = "light;{$dancinggoat.pricingtablewidget.backgroundcolor.option.light$}\ndark;{$dancinggoat.pricingtablewidget.backgroundcolor.option.dark$}\nprimary;{$dancinggoat.pricingtablewidget.backgroundcolor.option.primary$}\naccent;{$dancinggoat.pricingtablewidget.backgroundcolor.option.accent$}",
            Order = 3)]
        [ExcludeFromAiraTranslation]
        public string BackgroundColor { get; set; } = "light";


        /// <summary>
        /// CTA button target URL — pick any page or type an external URL.
        /// </summary>
        [UrlSelectorComponent(
            Label = "{$dancinggoat.pricingtablewidget.pageurl.label$}",
            Order = 4)]
        [ExcludeFromAiraTranslation]
        public string PageUrl { get; set; } = string.Empty;


        /// <summary>
        /// Label text for the CTA button.
        /// </summary>
        [TextInputComponent(
            Label = "{$dancinggoat.pricingtablewidget.pageurllabel.label$}",
            ExplanationText = "{$dancinggoat.pricingtablewidget.pageurllabel.explanationtext$}",
            Order = 5)]
        public string PageUrlLabel { get; set; } = "Get started";


        /// <summary>
        /// Key/value feature rows stored as a JSON array: [{"key":"...","value":"..."}]
        /// Edited via the interactive PricingFeatureList admin UI component.
        /// </summary>
#if !SEPARATED_ADMIN
        [PricingFeatureListComponent(
            Label = "{$dancinggoat.pricingtablewidget.features.label$}",
            Order = 6)]
#else
        // Fallback for live-site-only deployments (SeparatedAdmin=true) where admin packages are excluded.
        [TextAreaComponent(
            Label = "{$dancinggoat.pricingtablewidget.features.label$}",
            ExplanationText = "{$dancinggoat.pricingtablewidget.features.explanationtext$}",
            Order = 6)]
#endif
        [ExcludeFromAiraTranslation]
        public string Features { get; set; } = "[]";
    }
}
