using System.Collections.Generic;

namespace DancingGoat.Widgets
{
    /// <summary>
    /// View model for Pricing Table widget.
    /// </summary>
    public class PricingTableWidgetViewModel
    {
        /// <summary>
        /// Plan or tier title.
        /// </summary>
        public string Title { get; set; }


        /// <summary>
        /// Short description shown below the title.
        /// </summary>
        public string Description { get; set; }


        /// <summary>
        /// CSS class name derived from the selected background color.
        /// </summary>
        public string BackgroundColorCssClass { get; set; }


        /// <summary>
        /// CTA button target URL.
        /// </summary>
        public string PageUrl { get; set; }


        /// <summary>
        /// CTA button label text.
        /// </summary>
        public string PageUrlLabel { get; set; }


        /// <summary>
        /// Parsed list of key/value feature rows.
        /// </summary>
        public IList<PricingFeature> Features { get; set; } = new List<PricingFeature>();
    }


    /// <summary>
    /// Represents a single key/value row in the pricing table.
    /// </summary>
    public class PricingFeature
    {
        /// <summary>
        /// Feature name (left column).
        /// </summary>
        public string Key { get; set; }


        /// <summary>
        /// Feature value (right column).
        /// </summary>
        public string Value { get; set; }
    }
}
