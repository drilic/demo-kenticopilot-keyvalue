using System.Collections.Generic;
using System.Text.Json;
using System.Threading.Tasks;

using DancingGoat.Widgets;

using Kentico.PageBuilder.Web.Mvc;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ViewComponents;

[assembly: RegisterWidget(
    PricingTableWidgetViewComponent.IDENTIFIER,
    typeof(PricingTableWidgetViewComponent),
    "{$dancinggoat.pricingtablewidget.name$}",
    typeof(PricingTableWidgetProperties),
    Description = "{$dancinggoat.pricingtablewidget.description$}",
    IconClass = "icon-price-tag")]

namespace DancingGoat.Widgets
{
    /// <summary>
    /// View component for the Pricing Table widget.
    /// </summary>
    public class PricingTableWidgetViewComponent : ViewComponent
    {
        /// <summary>
        /// Widget identifier. Prefixed with DancingGoat.LandingPage so it is
        /// automatically allowed on landing pages via AreaRestrictionHelper.
        /// </summary>
        public const string IDENTIFIER = "DancingGoat.LandingPage.PricingTableWidget";

        private const string VIEW_PATH = "~/Components/Widgets/PricingTableWidget/_PricingTableWidget.cshtml";

        private static readonly Dictionary<string, string> ColorCssMap = new()
        {
            { "dark",    "pricing-table-card--dark" },
            { "primary", "pricing-table-card--primary" },
            { "accent",  "pricing-table-card--accent" },
        };

        private static readonly JsonSerializerOptions JsonOptions = new()
        {
            PropertyNameCaseInsensitive = true
        };


        /// <summary>
        /// Builds the view model and returns the widget view.
        /// </summary>
        public Task<ViewViewComponentResult> InvokeAsync(PricingTableWidgetProperties properties)
        {
            var model = new PricingTableWidgetViewModel
            {
                Title = properties.Title,
                Description = properties.Description,
                BackgroundColorCssClass = ResolveColorCssClass(properties.BackgroundColor),
                PageUrl = properties.PageUrl,
                PageUrlLabel = string.IsNullOrWhiteSpace(properties.PageUrlLabel)
                    ? "Get started"
                    : properties.PageUrlLabel,
                Features = ParseFeatures(properties.Features)
            };

            return Task.FromResult(View(VIEW_PATH, model));
        }


        private static string ResolveColorCssClass(string colorValue)
        {
            if (!string.IsNullOrWhiteSpace(colorValue)
                && ColorCssMap.TryGetValue(colorValue, out var cssClass))
            {
                return cssClass;
            }

            return "pricing-table--light";
        }


        /// <summary>
        /// Deserializes the JSON array produced by the React form component.
        /// Format: [{"key":"Feature name","value":"Feature value"}]
        /// </summary>
        private static IList<PricingFeature> ParseFeatures(string featuresJson)
        {
            if (string.IsNullOrWhiteSpace(featuresJson) || featuresJson == "[]")
            {
                return new List<PricingFeature>();
            }

            try
            {
                return JsonSerializer.Deserialize<List<PricingFeature>>(featuresJson, JsonOptions)
                    ?? new List<PricingFeature>();
            }
            catch
            {
                return new List<PricingFeature>();
            }
        }
    }
}
