import React, { useEffect, useRef, useState } from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Animated,
  ImageBackground,
  Platform,
  Dimensions,
  BackHandler,
  LayoutChangeEvent,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import ToggleSwitch from "toggle-switch-react-native";
import Navigation from "@components/Navigation";
import { ActivityboxPropsInterface, HomePropsInterface, MenuItemInterface, SliderItemInterface, SliderTabItemInterface } from "./_types/Home.i";
import { useResponsiveStyleSheet } from "@helper/responsiveStyleSheet";
import { sidemenuData, slider_items, sliderTabItemsData } from "static/Home";
/* create ImageBackground AnimatedComponent for side menu animation */
const AnimatedImageBackground = Animated.createAnimatedComponent(
  ImageBackground
);
const window = Dimensions.get("window");
/**
 * Activitybox
 */
const Activitybox = ({
  cover,
  bg,
  icon,
  title,
  coverstyle,
  iconwidth,
  datatype,
  datacurrent,
  datatotal,
  datalabel,
  datacurrentdec,
  dataunit,
  onPress,
  styles
}: ActivityboxPropsInterface) => {
  return (
    <TouchableOpacity style={styles.activityboxborder} onPress={onPress}>
      <LinearGradient
        start={{ x: 0.11, y: -0.21 }}
        end={{ x: 0.71, y: 0.38 }}
        colors={["rgba(255,255,255,0.4)", "rgba(255,255,255,0)"]}
        style={styles.activityboxborder}
      >
        <LinearGradient
          start={{ x: 0.24, y: -0.09 }}
          end={{ x: 0.78, y: 0.93 }}
          colors={["#5A5D87", "#3C3F69"]}
          style={styles.activitybox}
        >
          <Image source={cover} style={[styles.activityboxcover, coverstyle]} />
          <Image source={bg} style={styles.activityboxbg} />
          <LinearGradient
            start={{ x: 0.24, y: -0.09 }}
            end={{ x: 0.78, y: 0.93 }}
            colors={["rgba(90,93,135,0)", "#3C3F69"]}
            style={styles.activityboxoverlay}
          ></LinearGradient>
          <View style={styles.activityiconbox}>
            <Image
              source={icon}
              style={[styles.activityicon, { width: iconwidth }]}
            />
          </View>
          <View style={styles.activitydata}>
            {datatype == 1 ? (
              <View style={styles.activitydata}>
                <Text style={styles.activitydatalabel}>{datacurrent}</Text>
                <Text style={styles.activitydatalabel}>/</Text>
                <View style={styles.activitydatalabels}>
                  <Text style={styles.activitydatalabels1}>{datatotal}</Text>
                  <Text style={styles.activitydatalabels2}>{datalabel}</Text>
                </View>
              </View>
            ) : (
              <View style={styles.activitydata}>
                <Text style={styles.activitydatalabel}>{datacurrent}</Text>
                <Text style={styles.activitydatalabel2}>.{datacurrentdec}</Text>
                <View style={styles.activitydatalabels}>
                  <Text style={styles.activitydatalabels1}></Text>
                  <Text style={styles.activitydatalabels3}>{dataunit}</Text>
                </View>
              </View>
            )}
          </View>
          <LinearGradient
            start={{ x: 0.24, y: -0.09 }}
            end={{ x: 0.31, y: 1.04 }}
            colors={["#D0D2E8", "#ffffff"]}
            style={styles.activityboxtitle}
          >
            <Text style={styles.activityboxtitlel}>{title}</Text>
          </LinearGradient>
        </LinearGradient>
      </LinearGradient>
    </TouchableOpacity>
  );
};
/**
 * Home
 * figma page names : Home,Side Menu
 */
export default function Home({ navigation }: HomePropsInterface) {
  const styles = useStyle();
  const [slider_tabs_active, setSliderTabsActive] = useState<number>(0);
  const [side_menu_open, setSideMenuOpen] = useState<boolean>(false);
  const slider_tab_underline_AnimX = useRef(new Animated.Value(0)).current; // slider tab underline animation
  const side_menu_Anim = useRef(new Animated.Value(0)).current; // side menu animation
  const _imageslider = useRef(null)
  const [slider_tab_items, setSliderTabItems] = useState(sliderTabItemsData);
  const [sidemenu, setSidemenu] = useState(sidemenuData);
  useEffect(() => {
    const handleBackButtonClick = () => {
      /* close side menu if it's open after back press*/
      if (side_menu_open) {
        setSideMenuOpen(false);
        Animated.timing(side_menu_Anim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }).start();
        return true;
      }
    }
    const subscribe = BackHandler.addEventListener(
      "hardwareBackPress",
      handleBackButtonClick
    );
    return subscribe.remove();
  }, [side_menu_open])

  const slider_tab_item_press = (item: SliderTabItemInterface) => {
    _imageslider.current.scrollToIndex({ index: item.sliderkey }); // scroll slider to ne item index*/
  }
  const slider_viewable_items_changed = ({ viewableItems }) => {
    var item = viewableItems[0].item;
    let spacing = item.key * styles.tab.marginRight, // find spacing of the items before active menu item
      width = 0;
    slider_tab_items.slice(0, item.key).map((item, index) => {
      width += item.width; // find total width of the items before active menu item
    });
    // basicly find x location of the active menu base of the width of the tab items before + their spacing(margin) and animate indicator to location
    Animated.timing(slider_tab_underline_AnimX, {
      toValue: width + spacing, // width of the tab items before + their spacing(margin)
      duration: 500,
      useNativeDriver: true,
    }).start();
    setSliderTabsActive(item.key);// set active slider tab
  };
  const set_slider_tabs_width = (event: LayoutChangeEvent, item: SliderTabItemInterface) => {
    //find slider tab item width and save it for later animation
    var { width } = event.nativeEvent.layout;
    let items = slider_tab_items;
    items[item.key].width = width;
    setSliderTabItems(items);
  };
  const toggle_sidemenu = () => {
    /**
     * toggle_sidemenu
     * toggle open side menu
     */
    if (side_menu_open) {
      setSideMenuOpen(false);
      Animated.timing(side_menu_Anim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start();
    } else {
      setSideMenuOpen(true);
      Animated.timing(side_menu_Anim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }
  }
  const toggle_sidemenu_switchstate = (item: MenuItemInterface) => {
    /**
     * toggle_sidemenu_switchstate
     * toggle sidemenu switchstate on_toggle
     */
    let sidemenutmp = [...sidemenu];
    sidemenutmp[item.id - 1].switchstate = !sidemenutmp[item.id - 1].switchstate;
    setSidemenu(sidemenutmp);
  }
  const _render_slider_items = (item: SliderItemInterface) => {
    /**
     * _render_side_menu_item
     */
    return (
      <LinearGradient
        start={{ x: 0.35, y: -0.09 }}
        end={{ x: 0.65, y: 1.05 }}
        colors={["#FFA296", "#FD715F"]}
        style={styles.slidercard}
      >
        {/* slider image */}
        <Image source={item.image} style={styles.slidercardimage} />
        {/* slider overlay mask */}
        <Image source={item.mask} style={styles.slidercardmask} />
        {/* slider card cover ( those patterns on the image ) */}
        <Image
          source={require("@assets/cardcover.png")}
          style={[
            styles.slidercardcover,
            item.coverleft ? styles.slidercardcoverleft : {}, // card cover position (left or right)  flip the image
          ]}
        />
        {/* slider text */}
        <View style={styles.slidercardlabel}>
          <Text style={styles.slidercardlabel1}>{item.lableline1}</Text>
          <Text style={styles.slidercardlabel2}>{item.lableline2}</Text>
        </View>
      </LinearGradient>
    );
  };
  const _render_side_menu_item = (item: MenuItemInterface) => {
    /**
     * _render_side_menu_item
     * @param item menu item
     */
    return (
      <TouchableOpacity
        style={styles.sidemenulistitem}
        key={item.id}
        onPress={() => {
          if (item.id == 1) navigation.navigate("Profile"); //if profile item navigate to profile page
        }}
      >
        {/* menu icon */}
        <Image source={item.icon} style={styles.sidemenulisticon} />
        {/* menu text */}
        <Text style={styles.sidemenulisttext}>{item.title}</Text>
        {/* menu switch */}
        {item.switch ? (
          <ToggleSwitch
            isOn={item.switchstate}
            onColor="#505EDC"
            offColor="#8A8CB2"
            size="medium"
            onToggle={() => {
              toggle_sidemenu_switchstate(item);
            }}
            thumbOnStyle={styles.sidemenuthumbon}
            thumbOffStyle={styles.sidemenuthumboff}
            trackOnStyle={styles.sidemenutrackon}
            trackOffStyle={styles.sidemenutrackoff}
          />
        ) : null}
      </TouchableOpacity>
    );
  }
  const _render_side_menu = () => {
    /**
     * side menu
     */
    return (
      <View style={styles.sidemenu}>
        <View style={styles.sidemenuhead}>
          {/* user avatar */}
          <Image
            source={require("@assets/sidemenu/profileimg.png")}
            style={styles.sidemenuavatar}
          />
          {/* hello icon and text */}
          <View style={styles.sidemenuhello}>
            <MaskedView
              style={styles.sidemenuhelloview}
              maskElement={
                <View style={styles.sidemenuhellomaskview}>
                  <Text style={styles.sidemenuhellomasktext}>Hello</Text>
                </View>
              }
            >
              <LinearGradient
                start={{ x: 0.5, y: -0.3 }}
                end={{ x: 0.5, y: 1.27 }}
                colors={["#ffffff", "#8A8CB3"]}
                style={styles.sidemenuhellomaskbg}
              ></LinearGradient>
            </MaskedView>
            <Image
              source={require("@assets/sidemenu/hi.png")}
              style={styles.sidemenuhelloicon}
            />
          </View>
          {/* user name */}
          <MaskedView
            style={styles.sidemenuusernameview}
            maskElement={
              <View style={styles.sidemenuusernamemaskview}>
                <Text style={styles.sidemenuusernamemasktext}>Thomas</Text>
              </View>
            }
          >
            <LinearGradient
              start={{ x: 0.5, y: -0.3 }}
              end={{ x: 0.5, y: 1.27 }}
              colors={["#ffffff", "#8A8CB3"]}
              style={styles.sidemenuusernamemaskbg}
            ></LinearGradient>
          </MaskedView>
          {/**
           * menu
           * for render item refer to "_render_side_menu_item" function
           */}
          <FlatList
            style={[
              styles.sidemenulist,
              { height: window.height * 0.75 - 300 }, // set menu height base on remaining space after side menu is open
            ]}
            data={sidemenu}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => _render_side_menu_item(item)}
            keyExtractor={(item) => item.id.toString()}
          />
        </View>
      </View>
    );
  }
  const _render_slider_tab_item = (item: SliderTabItemInterface) => {
    /**
     * _render_slider_tab_item
     */
    return (
      <TouchableOpacity
        onLayout={(event) => {
          set_slider_tabs_width(event, item); // set item width for animation
        }}
        onPress={() => {
          slider_tab_item_press(item);
        }}
        style={styles.tab}
      >
        <Text
          style={[
            styles.tabtxt,
            slider_tabs_active == item.key
              ? styles.tabtxtactive
              : {}, //if it is the active tab change it color to white
          ]}
        >
          {item.value}
        </Text>
      </TouchableOpacity>
    );
  }
  return (
    <ImageBackground source={require("@assets/bg.png")} style={styles.bg}>
      {/* home page background shadow */}
      <Animated.View
        style={[
          styles.sidebarbgshadow,
          {
            transform: [
              {
                scale: side_menu_Anim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 0.85], //scale down home page background shadow
                }),
              },
              {
                translateY: side_menu_Anim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, window.height * 0.75 - 10], //move down home page background shadow to 7.5 - 10px of the window height
                }),
              },
            ],
          },
        ]}
      />
      {_render_side_menu()}
      <TouchableOpacity
        disabled={!side_menu_open}
        activeOpacity={1}
        onPress={() => {
          toggle_sidemenu();
        }}
        style={{
          transform: [
            {
              scale: side_menu_Anim.interpolate({
                inputRange: [0, 1],
                outputRange: [1, 0.9], // scale down home page
              }),
            },
            {
              translateY: side_menu_Anim.interpolate({
                inputRange: [0, 1],
                outputRange: [0, window.height * 0.75], //move down home page to 7.5 of the window height
              }),
            },
          ],
        }}
      >
        <AnimatedImageBackground
          source={require("@assets/bg.png")}
          style={[
            styles.bg,
            {
              borderRadius: side_menu_Anim.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 23], // animate border radius
              }),
              overflow: "hidden",
            },
          ]}
        >
          <SafeAreaView style={styles.container} edges={['right', 'left', 'top']}>
            <View style={styles.container2}>
              {/*toolbar start*/}
              <View style={styles.topbar}>
                <TouchableOpacity
                  onPress={() => {
                    toggle_sidemenu();
                  }}
                  style={styles.menu}
                >
                  <Image
                    source={require("@assets/menu.png")}
                    style={styles.menuicon}
                  />
                </TouchableOpacity>
                <View style={styles.logo}>
                  <Image
                    source={require("@assets/logo.png")}
                    style={styles.logoicon}
                  />
                </View>
                <TouchableOpacity
                  onPress={() => {
                    console.log("profile");
                    navigation.navigate("Profile"); //navigate to profile page
                  }}
                >
                  <Image
                    source={require("@assets/profile.png")}
                    style={styles.profileicon}
                  />
                </TouchableOpacity>
              </View>
              {/*toolbar end*/}
              {/*scrollview start*/}
              <ScrollView
                style={styles.containerscroll}
                showsVerticalScrollIndicator={false}
              >
                <View style={styles.containerscrollbox}>
                  {/*title start*/}
                  <View style={styles.title}>
                    <Text style={styles.label}>Let's Have</Text>
                    <MaskedView
                      maskElement={
                        <View style={styles.masklabel}>
                          <Text style={styles.masklabeltext}>
                            Some Activity!
                          </Text>
                        </View>
                      }
                    >
                      <Image
                        source={require("@assets/hometitlemask.png")}
                        style={styles.masklabelimg}
                      />
                    </MaskedView>
                  </View>
                  {/*title end*/}
                  {/*activities start*/}
                  <View style={styles.activities}>
                    {/*activities walking start*/}
                    <Activitybox
                      cover={require("@assets/icons/walk_cover.png")}
                      bg={require("@assets/walking_bg.png")}
                      icon={require("@assets/icons/walk.png")}
                      title="Walking"
                      iconwidth={64}
                      datatype={1}
                      datacurrent={0}
                      datatotal={8000}
                      datalabel="STEPS"
                      onPress={() => {
                        console.log("steps");
                      }}
                      styles={styles}
                    />
                    {/*activities walking end*/}
                    {/*activities running start*/}
                    <Activitybox
                      cover={require("@assets/icons/running_cover.png")}
                      bg={require("@assets/running_bg.png")}
                      icon={require("@assets/icons/running.png")}
                      title="Running"
                      coverstyle={{ bottom: 24, left: 12, opacity: 0.05 }}
                      iconwidth={48}
                      datatype={2}
                      datacurrent={0}
                      datacurrentdec={0}
                      dataunit="KM"
                      onPress={() => {
                        console.log("Running");
                      }}
                      styles={styles}
                    />
                    {/*activities running end*/}
                    {/*activities cycling start*/}
                    <Activitybox
                      cover={require("@assets/icons/bike-bicycle_cover.png")}
                      bg={require("@assets/cycling_bg.png")}
                      icon={require("@assets/icons/bike-bicycle.png")}
                      title="Cycling"
                      coverstyle={{ opacity: 0.05 }}
                      iconwidth={64}
                      datatype={2}
                      datacurrent={0}
                      datacurrentdec={0}
                      dataunit="KM"
                      onPress={() => {
                        navigation.navigate("Clubnav", {
                          screen: "Cycling",
                        }); /*navigate to cycling page*/
                      }}
                      styles={styles}
                    />
                    {/*activities cycling end*/}
                  </View>
                  {/*activities end*/}
                  {/*slider start*/}
                  <View>
                    {/*slider tabs start*/}
                    <FlatList
                      style={styles.tabs}
                      data={slider_tab_items}
                      horizontal={true}
                      keyExtractor={(item) => item.key.toString()}
                      renderItem={({ item }) =>
                        _render_slider_tab_item(item)
                      }
                    />
                    {/*slider tabs end*/}
                    {/*slider tabsunderline animation start*/}
                    <View>
                      <Animated.View
                        style={[
                          styles.tabunderline,
                          {
                            transform: [
                              {
                                translateX: slider_tab_underline_AnimX,
                              },
                            ],
                          },
                        ]}
                      ></Animated.View>
                    </View>
                    {/*slider tabsunderline animation end*/}
                    {/*slider images start*/}
                    <FlatList
                      ref={_imageslider}
                      style={styles.sliderbox}
                      data={slider_items}
                      snapToAlignment={"center"}
                      snapToInterval={
                        styles.slidercard.width +
                        styles.slidercard.marginLeft +
                        styles.slidercard.marginRight
                      } // Adjust to your content width
                      decelerationRate={"fast"}
                      pagingEnabled
                      horizontal={true}
                      keyExtractor={(item) => item.key.toString()}
                      renderItem={({ item }) =>
                        _render_slider_items(item)
                      }
                      onViewableItemsChanged={
                        slider_viewable_items_changed
                      }
                      viewabilityConfig={{
                        itemVisiblePercentThreshold: 50,
                      }}
                    />
                    {/*slider images end*/}
                  </View>
                </View>
              </ScrollView>
              {/*scrollview end*/}
            </View>
            {/*navigation start (remove comment when you don't want to use react native navigation bottom tab)*/}
            <Navigation activepageindex={0} />
            {/* fix navigation safe area background fix */}
            <View style={styles.navigationbgfix} />
            {/*navigation end*/}
          </SafeAreaView>
          <StatusBar style="light" />
        </AnimatedImageBackground>
      </TouchableOpacity>
    </ImageBackground>
  );
}
/**
 * style
 * * note : stylesheet is converted to responsiveStyleSheet because we need to use responsive ratio . if you don't want to use resposive ratio you can use the normal stylesheet version
 */
function useStyle() {
  const styles = useResponsiveStyleSheet({
    container: {
      flex: 1,
    },
    container2: {
      flex: 1,
      paddingTop: '44@ratio',
    },
    containerscroll: {
      flex: 1,
      marginTop: '10@ratio',
    },
    containerscrollbox: {
      paddingHorizontal: '16@ratio',
    },
    navigationbgfix: {
      backgroundColor: "#1A1735",
      position: "absolute",
      width: "100%",
      height: '100@ratio',
      bottom: 0,
      zIndex: -1,
    },
    bg: {
      width: "100%",
      height: "100%",
      resizeMode: "cover",
      backgroundColor: "#1A1735",
    },
    topbar: {
      width: "100%",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: '16@ratio',
    },
    menu: {
      height: '38@ratio',
      justifyContent: "center",
    },
    menuicon: {
      width: '24@ratio',
      height: '11@ratio',
      resizeMode: "contain",
    },
    logo: {
      flex: 1,
      alignItems: "center",
    },
    logoicon: {
      width: '68@ratio',
      height: '21@ratio',
    },
    profileicon: {
      width: '38@ratio',
      height: '38@ratio',
    },
    title: {
      marginTop: '40@ratio',
      height: '85@ratio',
      marginBottom: '32@ratio',
    },
    label: {
      fontFamily: "Gilroy-Light",
      fontSize: '30@ratio',
      color: "#fff",
    },
    masklabel: {
      backgroundColor: "transparent",
      height: '49@ratio',
      alignItems: "flex-start",
    },
    masklabeltext: {
      fontSize: '40@ratio',
      color: "white",
      fontFamily: "Gilroy-ExtraBold",
    },
    masklabelimg: {
      width: "100%",
      height: '257@ratio',
      marginTop: '-70@ratio',
      marginLeft: '-20@ratio',
    },
    activities: {
      flexDirection: "row",
      height: '168@ratio',
    },
    activityboxborder: {
      height: '168@ratio',
      borderRadius: '16@ratio',
      padding: '1@ratio',
      flex: 1,
      marginHorizontal: '4@ratio',
    },
    activitybox: {
      height: "100%",
      borderRadius: '16@ratio',
      overflow: "hidden",
    },
    activityboxcover: {
      position: "absolute",
      bottom: '-5@ratio',
      left: '-15@ratio',
      opacity: 0.1,
    },
    activityboxbg: {
      position: "absolute",
      top: 0,
      left: 0,
      resizeMode: "cover",
      opacity: 0.15,
    },
    activityboxoverlay: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
    },
    activityiconbox: {
      width: '64@ratio',
      height: '64@ratio',
      justifyContent: "center",
      alignItems: "center",
      alignSelf: "center",
      marginTop: '9@ratio',
    },
    activityicon: {
      maxWidth: '64@ratio',
      resizeMode: "contain",
    },
    activitydata: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      height: '30@ratio',
      marginBottom: '8@ratio',
    },
    activitydatalabel: {
      fontSize: '24@ratio',
      fontFamily: "Gilroy-Bold",
      color: "#fbfbfb",
    },
    activitydatalabel2: {
      fontSize: '16@ratio',
      fontFamily: "Gilroy-Bold",
      color: "#fbfbfb",
      alignSelf: "flex-end",
      marginBottom: '2@ratio',
    },
    activitydatalabels: {
      marginLeft: '3@ratio',
      alignItems: "center",
    },
    activitydatalabels1: {
      fontFamily: "Gilroy-Bold",
      fontSize: '12@ratio',
      color: "#fbfbfb",
    },
    activitydatalabels2: {
      fontFamily: "Gilroy-Bold",
      fontSize: '10@ratio',
      color: "rgba(251,251,251,0.5)",
      marginTop: '-3@ratio',
    },
    activitydatalabels3: {
      fontFamily: "Gilroy-Bold",
      fontSize: '10@ratio',
      color: "rgba(251,251,251,0.5)",
      marginTop: '-5@ratio',
      marginLeft: '3@ratio',
    },
    activityboxtitle: {
      width: window.width <= 320 ? '80@ratio' : '90@ratio', // responsive
      height: '45@ratio',
      alignSelf: "center",
      borderRadius: '12@ratio',
      justifyContent: "center",
      alignItems: "center",
    },
    activityboxtitlel: {
      fontFamily: "Gilroy-Bold",
      color: "#3C3F69",
      fontSize: '14@ratio',
    },
    tabs: {
      flexDirection: "row",
      marginTop: '20@ratio',
    },
    tab: {
      marginRight: '20@ratio',
      paddingVertical: '10@ratio',
    },
    tabtxt: {
      fontFamily: "Gilroy-SemiBold",
      fontSize: '14@ratio',
      color: "#8A8CB2",
    },
    tabtxtactive: {
      color: "#FBFBFB",
    },
    tabunderline: {
      width: '10@ratio',
      height: '2@ratio',
      backgroundColor: "#FBFBFB",
      position: "absolute",
      left: 0,
      bottom: '3@ratio',
    },
    slidercard: {
      width: '313@ratio',
      height: '233@ratio',
      borderRadius: '16@ratio',
      marginRight: '4@ratio',
      marginLeft: '16@ratio',
      overflow: "hidden",
    },
    sliderbox: {
      marginTop: '20@ratio',
      paddingBottom: '10@ratio',
      marginHorizontal: '-16@ratio',
    },
    slidercardcover: {
      position: "absolute",
      right: 0,
      top: 0,
      width: "100%",
      height: "100%",
      resizeMode: "cover",
      zIndex: 3,
    },
    slidercardcoverleft: {
      transform: [{ rotateY: "180deg" }],
    },
    slidercardmask: {
      position: "absolute",
      right: 0,
      top: 0,
      width: "100%",
      height: "100%",
      resizeMode: "cover",
      zIndex: 2,
    },
    slidercardoverlay: {
      position: "absolute",
      right: 0,
      top: 0,
      width: "100%",
      height: "100%",
      zIndex: 1,
      opacity: 0.5,
    },
    slidercardimage: {
      width: "100%",
      height: "100%",
      resizeMode: "cover",
    },
    slidercardlabel: {
      position: "absolute",
      left: '32@ratio',
      bottom: '35@ratio',
      zIndex: 4,
    },
    slidercardlabel1: {
      fontSize: '24@ratio',
      color: "white",
      fontFamily: "Gilroy-Regular",
    },
    slidercardlabel2: {
      fontSize: '30@ratio',
      color: "white",
      fontFamily: "Gilroy-Black",
    },
    sidebarbgshadow: {
      position: "absolute",
      width: "100%",
      height: "100%",
      borderRadius: '32@ratio',
      backgroundColor: "rgba(60,63,105,0.3)",
    },
    sidemenu: {
      position: "absolute",
      zIndex: 0,
      width: "100%",
    },
    sidemenuhead: {
      paddingTop: '64@ratio',
      flexDirection: "column",
      alignItems: "center",
    },
    sidemenuavatar: {
      width: '100@ratio',
      height: '100@ratio',
      borderRadius: Platform.OS == "ios" ? '50@ratio' : '100@ratio', // ios fix
      marginBottom: '23@ratio',
    },
    sidemenuhello: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
    },
    sidemenuhelloview: {
      width: '55@ratio',
    },
    sidemenuhelloicon: {
      width: '16@ratio',
      height: '16@ratio',
    },
    sidemenuhellomaskbg: {
      width: "100%",
      height: '20@ratio',
    },
    sidemenuhellomaskview: {
      backgroundColor: "transparent",
      height: '20@ratio',
      alignItems: "center",
    },
    sidemenuhellomasktext: {
      fontSize: '20@ratio',
      color: "white",
      fontFamily: "Gilroy-Medium",
    },
    sidemenuusernameview: {
      width: "100%",
      marginTop: '10@ratio',
    },
    sidemenuusernamemaskbg: {
      width: "100%",
      height: '24@ratio',
    },
    sidemenuusernamemaskview: {
      backgroundColor: "transparent",
      height: '24@ratio',
      alignItems: "center",
    },
    sidemenuusernamemasktext: {
      fontSize: '24@ratio',
      color: "white",
      fontFamily: "Gilroy-Bold",
    },
    sidemenulist: {
      width: "100%",
      paddingHorizontal: '34@ratio',
      marginTop: '22@ratio',
    },
    sidemenulistitem: {
      flexDirection: "row",
      marginVertical: '14@ratio',
      alignItems: "center",
    },
    sidemenulisticon: {
      width: '24@ratio',
      height: '24@ratio',
      resizeMode: "contain",
      marginRight: '22@ratio',
    },
    sidemenulisttext: {
      flex: 1,
      fontSize: '16@ratio',
      color: "white",
      fontFamily: "Gilroy-Bold",
    },
    sidemenuthumbon: {
      width: '26@ratio',
      height: '26@ratio',
      borderRadius: Platform.OS == "ios" ? '13@ratio' : '26@ratio', // ios fix
    },
    sidemenuthumboff: {
      width: '26@ratio',
      height: '26@ratio',
      borderRadius: Platform.OS == "ios" ? '13@ratio' : '26@ratio', // ios fix
    },
    sidemenutrackon: {
      width: '52@ratio',
      height: '30@ratio',
      padding: '2@ratio',
    },
    sidemenutrackoff: {
      width: '52@ratio',
      height: '30@ratio',
      padding: '2@ratio',
    },
  });
  return styles
}
/**
 * style
 * * you can remove this const
 * * use this style if you don't want to use ratio ( comment the code on line 24 )
 */
const styles_old = StyleSheet.create({
  container: {
    flex: 1,
  },
  container2: {
    flex: 1,
    paddingTop: 44,
  },
  containerscroll: {
    flex: 1,
    marginTop: 10,
  },
  containerscrollbox: {
    paddingHorizontal: 16,
  },
  navigationbgfix: {
    backgroundColor: "#1A1735",
    position: "absolute",
    width: "100%",
    height: 100,
    bottom: 0,
    zIndex: -1,
  },
  bg: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    backgroundColor: "#1A1735",
  },
  topbar: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  menu: {
    height: 38,
    justifyContent: "center",
  },
  menuicon: {
    width: 24,
    height: 11,
    resizeMode: "contain",
  },
  logo: {
    flex: 1,
    alignItems: "center",
  },
  logoicon: {
    width: 68,
    height: 21,
  },
  profileicon: {
    width: 38,
    height: 38,
  },
  title: {
    marginTop: 40,
    height: 85,
    marginBottom: 32,
  },
  label: {
    fontFamily: "Gilroy-Light",
    fontSize: 30,
    color: "#fff",
  },
  masklabel: {
    backgroundColor: "transparent",
    height: 49,
    alignItems: "flex-start",
  },
  masklabeltext: {
    fontSize: 40,
    color: "white",
    fontFamily: "Gilroy-ExtraBold",
  },
  masklabelimg: {
    width: "100%",
    height: 257,
    marginTop: -70,
    marginLeft: -20,
  },
  activities: {
    flexDirection: "row",
    height: 168,
  },
  activityboxborder: {
    height: 168,
    borderRadius: 16,
    padding: 1,
    flex: 1,
    marginHorizontal: 4,
  },
  activitybox: {
    height: "100%",
    borderRadius: 16,
    overflow: "hidden",
  },
  activityboxcover: {
    position: "absolute",
    bottom: -5,
    left: -15,
    opacity: 0.1,
  },
  activityboxbg: {
    position: "absolute",
    top: 0,
    left: 0,
    resizeMode: "cover",
    opacity: 0.15,
  },
  activityboxoverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  activityiconbox: {
    width: 64,
    height: 64,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 9,
  },
  activityicon: {
    maxWidth: 64,
    resizeMode: "contain",
  },
  activitydata: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    height: 30,
    marginBottom: 8,
  },
  activitydatalabel: {
    fontSize: 24,
    fontFamily: "Gilroy-Bold",
    color: "#fbfbfb",
  },
  activitydatalabel2: {
    fontSize: 16,
    fontFamily: "Gilroy-Bold",
    color: "#fbfbfb",
    alignSelf: "flex-end",
    marginBottom: 2,
  },
  activitydatalabels: {
    marginLeft: 3,
    alignItems: "center",
  },
  activitydatalabels1: {
    fontFamily: "Gilroy-Bold",
    fontSize: 12,
    color: "#fbfbfb",
  },
  activitydatalabels2: {
    fontFamily: "Gilroy-Bold",
    fontSize: 10,
    color: "rgba(251,251,251,0.5)",
    marginTop: -3,
  },
  activitydatalabels3: {
    fontFamily: "Gilroy-Bold",
    fontSize: 10,
    color: "rgba(251,251,251,0.5)",
    marginTop: -5,
    marginLeft: 3,
  },
  activityboxtitle: {
    width: window.width <= 320 ? 80 : 90, // responsive
    height: 45,
    alignSelf: "center",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  activityboxtitlel: {
    fontFamily: "Gilroy-Bold",
    color: "#3C3F69",
    fontSize: 14,
  },
  tabs: {
    flexDirection: "row",
    marginTop: 20,
  },
  tab: {
    marginRight: 20,
    paddingVertical: 10,
  },
  tabtxt: {
    fontFamily: "Gilroy-SemiBold",
    fontSize: 14,
    color: "#8A8CB2",
  },
  tabtxtactive: {
    color: "#FBFBFB",
  },
  tabunderline: {
    width: 10,
    height: 2,
    backgroundColor: "#FBFBFB",
    position: "absolute",
    left: 0,
    bottom: 3,
  },
  slidercard: {
    width: 313,
    height: 233,
    borderRadius: 16,
    marginRight: 4,
    marginLeft: 16,
    overflow: "hidden",
  },
  sliderbox: {
    marginTop: 20,
    paddingBottom: 10,
    marginHorizontal: -16,
  },
  slidercardcover: {
    position: "absolute",
    right: 0,
    top: 0,
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    zIndex: 3,
  },
  slidercardcoverleft: {
    transform: [{ rotateY: "180deg" }],
  },
  slidercardmask: {
    position: "absolute",
    right: 0,
    top: 0,
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    zIndex: 2,
  },
  slidercardoverlay: {
    position: "absolute",
    right: 0,
    top: 0,
    width: "100%",
    height: "100%",
    zIndex: 1,
    opacity: 0.5,
  },
  slidercardimage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  slidercardlabel: {
    position: "absolute",
    left: 32,
    bottom: 35,
    zIndex: 4,
  },
  slidercardlabel1: {
    fontSize: 24,
    color: "white",
    fontFamily: "Gilroy-Regular",
  },
  slidercardlabel2: {
    fontSize: 30,
    color: "white",
    fontFamily: "Gilroy-Black",
  },
  sidebarbgshadow: {
    position: "absolute",
    width: "100%",
    height: "100%",
    borderRadius: 32,
    backgroundColor: "rgba(60,63,105,0.3)",
  },
  sidemenu: {
    position: "absolute",
    zIndex: 0,
    width: "100%",
  },
  sidemenuhead: {
    paddingTop: 64,
    flexDirection: "column",
    alignItems: "center",
  },
  sidemenuavatar: {
    width: 100,
    height: 100,
    borderRadius: Platform.OS == "ios" ? 50 : 100, // ios fix
    marginBottom: 23,
  },
  sidemenuhello: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  sidemenuhelloview: {
    width: 55,
  },
  sidemenuhelloicon: {
    width: 16,
    height: 16,
  },
  sidemenuhellomaskbg: {
    width: "100%",
    height: 20,
  },
  sidemenuhellomaskview: {
    backgroundColor: "transparent",
    height: 20,
    alignItems: "center",
  },
  sidemenuhellomasktext: {
    fontSize: 20,
    color: "white",
    fontFamily: "Gilroy-Medium",
  },
  sidemenuusernameview: {
    width: "100%",
    marginTop: 10,
  },
  sidemenuusernamemaskbg: {
    width: "100%",
    height: 24,
  },
  sidemenuusernamemaskview: {
    backgroundColor: "transparent",
    height: 24,
    alignItems: "center",
  },
  sidemenuusernamemasktext: {
    fontSize: 24,
    color: "white",
    fontFamily: "Gilroy-Bold",
  },
  sidemenulist: {
    width: "100%",
    paddingHorizontal: 34,
    marginTop: 22,
  },
  sidemenulistitem: {
    flexDirection: "row",
    marginVertical: 14,
    alignItems: "center",
  },
  sidemenulisticon: {
    width: 24,
    height: 24,
    resizeMode: "contain",
    marginRight: 22,
  },
  sidemenulisttext: {
    flex: 1,
    fontSize: 16,
    color: "white",
    fontFamily: "Gilroy-Bold",
  },
  sidemenuthumbon: {
    width: 26,
    height: 26,
    borderRadius: Platform.OS == "ios" ? 13 : 26, // ios fix
  },
  sidemenuthumboff: {
    width: 26,
    height: 26,
    borderRadius: Platform.OS == "ios" ? 13 : 26, // ios fix
  },
  sidemenutrackon: {
    width: 52,
    height: 30,
    padding: 2,
  },
  sidemenutrackoff: {
    width: 52,
    height: 30,
    padding: 2,
  },
});
