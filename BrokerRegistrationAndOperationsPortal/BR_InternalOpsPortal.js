$(document).ready(function () {

    (function () {
        var MARKERS = [
            ['span[name="Ops_cards_style_dlb"]', "pi-has-ops-cards"],
            ['span[name="MyCustomer_List_Style_dlb"]', "pi-has-mycust-list"]
        ];

        function sync() {
            for (var m = 0; m < MARKERS.length; m++) {
                var sel = MARKERS[m][0];
                var cls = MARKERS[m][1];
                var want = [];
                var nodes = document.querySelectorAll(sel);

                for (var i = 0; i < nodes.length; i++) {
                    var el = nodes[i].parentElement;

                    while (el && want.indexOf(el) === -1) {
                        want.push(el);
                        el = el.parentElement;
                    }
                }

                for (var a = 0; a < want.length; a++) {
                    if (!want[a].classList.contains(cls)) {
                        want[a].classList.add(cls);
                    }
                }

                var stale = document.getElementsByClassName(cls);

                for (var s = stale.length - 1; s >= 0; s--) {
                    if (want.indexOf(stale[s]) === -1) {
                        stale[s].classList.remove(cls);
                    }
                }
            }
        }

        window.piSyncOpsAndMyCustomerMarkers = sync;
        sync();

        if (window.MutationObserver) {
            new MutationObserver(sync).observe(document.documentElement, {
                childList: true,
                subtree: true
            });
        }
    })();
    //New code added
    function enhanceNativeTabsToSidebar() {

        $('.tab-box-body .form').each(function () {
            var $headerView = $(this).find('.view').first();
            if ($headerView.length > 0 && !$headerView.hasClass('global-top-navbar')) {
                $headerView.addClass('global-top-navbar');
            }
        });

        var $tabList = $('ul.tab-box-tabs:not(.sidebar-processed)');

        if ($tabList.length > 0) {
            $tabList.addClass('sidebar-processed'); // Mark as done

            // Helper function to find tab by its actual text
            function getTabLiByText(textToFind) {
                var foundLi = null;
                $tabList.find('li').each(function () {
                    if ($(this).text().trim() === textToFind) {
                        foundLi = $(this);
                        return false; // break loop
                    }
                });
                return foundLi;
            }

            var $brokerTab = getTabLiByText("Broker Status");
            if ($brokerTab) {
                // $('<li class="sidebar-section-header">BROKERS</li>').insertBefore($brokerTab);
                var icon1 = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="sidebar-icon" style="margin-right: 12px;"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>`;
                $brokerTab.find('.tab-text').prepend(icon1);
            }

            // 2. Approvals (Worklist) Tab
            var $reviewTab = getTabLiByText("Approvals");
            if ($reviewTab) {
                // $('<li class="sidebar-section-header" style="margin-top: 24px;">REVIEW</li>').insertBefore($reviewTab);
                var icon2 = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="sidebar-icon" style="margin-right: 12px;"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`;
                $reviewTab.find('.tab-text').prepend(icon2);
            }

            // 3. Admin / Configuration Tab
            var $setupTab = getTabLiByText("Broker Activity");
            if ($setupTab) {
                // $('<li class="sidebar-section-header" style="margin-top: 24px;">SETUP</li>').insertBefore($setupTab);
                var icon3 = `<svg viewBox="4 4 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="sidebar-icon" style="width: 16px; height: 16px; margin-right: 12px;"><circle cx="12" cy="10" r="2.5"></circle><path d="M7 17c0-2 2-3 5-3s5 1 5 3"></path><path d="M5 9a8 8 0 0 1 14 0"></path><path d="M15 9h4V5"></path><path d="M19 15a8 8 0 0 1-14 0"></path><path d="M9 15H5v4"></path></svg>`;
                $setupTab.find('.tab-text').prepend(icon3);
            }
            // 1. All Customer Offers Tab (Tag/Offer Icon)
            var $offersTab = getTabLiByText("Customer Offers");
            if ($offersTab) {
                var offersIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="sidebar-icon" style="width: 16px; height: 16px; margin-right: 12px;"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>`;
                $offersTab.find('.tab-text').prepend(offersIcon);
            }
            
            // 2. Configuration Tab (Settings Gear Icon)
            var $configTab = getTabLiByText("Configuration");
            if ($configTab) {
                var configIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="sidebar-icon" style="width: 16px; height: 16px; margin-right: 12px;"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`;
                $configTab.find('.tab-text').prepend(configIcon);
            }
             // Translation Tab (Languages Icon)
            var $translationTab = getTabLiByText("Translation");
            if ($translationTab) {
                    var translationIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="sidebar-icon" style="width: 16px; height: 16px; margin-right: 12px; vertical-align: middle;"><path d="m5 8 6 6"></path><path d="m4 14 6-6 2-3"></path><path d="M2 5h12"></path><path d="M7 2h1"></path><path d="m22 22-5-10-5 10"></path><path d="M14 18h6"></path></svg>`;
                    $translationTab.find('.tab-text').prepend(translationIcon);
            }
            // Countries Tab (Globe Icon)
            var $countriesTab = getTabLiByText("Countries");
            if ($countriesTab) {
                    var countriesIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="sidebar-icon" style="width: 16px; height: 16px; margin-right: 12px; vertical-align: middle;"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20"></path><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`;
                    $countriesTab.find('.tab-text').prepend(countriesIcon);
            }
            // Cities Tab (City Icon)
            var $citiesTab = getTabLiByText("Cities");
            if ($citiesTab) {
                    var citiesIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="sidebar-icon" style="width: 16px; height: 16px; margin-right: 12px; vertical-align: middle;"><path d="M3 21h18"></path><path d="M5 21V7l8-4v18"></path><path d="M19 21V11l-6-4"></path><path d="M9 9v.01"></path><path d="M9 12v.01"></path><path d="M9 15v.01"></path><path d="M9 18v.01"></path><path d="M16 14v.01"></path><path d="M16 17v.01"></path><path d="M16 20v.01"></path></svg>`;
                    $citiesTab.find('.tab-text').prepend(citiesIcon);
            }
            // Manage Commission Rate Tab (Percent/Rate Icon)
            var $commissionRateTab = getTabLiByText("Manage Commission Rate");
            if ($commissionRateTab) {
                var commissionRateIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="sidebar-icon" style="width: 16px; height: 16px; margin-right: 12px;"><line x1="19" y1="5" x2="5" y2="19"></line><circle cx="6.5" cy="6.5" r="2.5"></circle><circle cx="17.5" cy="17.5" r="2.5"></circle></svg>`;
                $commissionRateTab.find('.tab-text').prepend(commissionRateIcon);
            }

            // Sub Users Tab (Users Group Icon)
            var $subUsersTab = getTabLiByText("Sub Users");
            if ($subUsersTab) {
                var subUsersIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="sidebar-icon" style="width: 16px; height: 16px; margin-right: 12px;"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`;
                $subUsersTab.find('.tab-text').prepend(subUsersIcon);
            }
            // Registration approval tab icon
            var $regApprovalsTab = getTabLiByText("Registration Approvals");
            if ($regApprovalsTab) {
                var regApprovalsIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="sidebar-icon" style="width: 16px; height: 16px; margin-right: 12px;"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><polyline points="17 11 19 13 23 9"></polyline></svg>`;
                $regApprovalsTab.find('.tab-text').prepend(regApprovalsIcon);
            }

            // Payment (Commision) Approval tab icon
            var $commApprovalsTab = getTabLiByText("Payment Approvals");
            if ($commApprovalsTab) {
                var commApprovalsIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="sidebar-icon" style="width: 16px; height: 16px; margin-right: 12px;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><polyline points="9 15 11 17 15 13"></polyline></svg>`;
                $commApprovalsTab.find('.tab-text').prepend(commApprovalsIcon);
            }
        }
    }

    // Try immediately
    enhanceNativeTabsToSidebar();

    // K2 observer fallback
    let domTimer;
    let observer = new MutationObserver(function () {
        clearTimeout(domTimer);
        domTimer = setTimeout(function () {
            enhanceNativeTabsToSidebar();
        }, 150);
    });
    observer.observe(document.body, { childList: true, subtree: true });
});
