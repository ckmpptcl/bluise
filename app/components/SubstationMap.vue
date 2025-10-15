<template>
  <div class="w-full h-96" ref="mapEl"></div>
</template>

<script lang="ts">
import { Component, Prop, Vue, Watch } from 'nuxt-property-decorator';

type Station = {
  district: string;
  substation: string;
  status: string;
  lat?: number | string;
  lng?: number | string;
};

@Component
export default class SubstationMap extends Vue {
  @Prop({ required: true, type: Array }) readonly stations!: Station[];
  @Prop({ default: 6 }) readonly zoom!: number;

  map: any = null;
  markers: any[] = [];
  geocoder: any = null;
  geocodeCache: Record<string, { lat: number; lng: number }> = {};

  async mounted() {
    await this.ensureGoogleMaps();
    this.initMap();
    await this.renderMarkers();
  }

  beforeDestroy() {
    this.markers.forEach(m => m.setMap(null));
  }

  @Watch('stations')
  async onStationsChanged() {
    await this.renderMarkers();
  }

  get center(): google.maps.LatLngLiteral {
    const first = this.stations.find(s => this.parseLatLng(s));
    return first ? (this.parseLatLng(first) as google.maps.LatLngLiteral) : { lat: 30.3753, lng: 69.3451 };
  }

  parseLatLng(s: Station): google.maps.LatLngLiteral | null {
    const lat = typeof s.lat === 'string' ? parseFloat(s.lat) : s.lat;
    const lng = typeof s.lng === 'string' ? parseFloat(s.lng) : s.lng;
    if (typeof lat === 'number' && typeof lng === 'number' && !Number.isNaN(lat) && !Number.isNaN(lng)) {
      return { lat, lng };
    }
    return null;
  }

  async ensureGoogleMaps(): Promise<void> {
    if ((window as any).google && (window as any).google.maps) return;
    const apiKey = this.$config.googleMapsApiKey;
    if (!apiKey) return;
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}`;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Google Maps failed to load'));
      document.head.appendChild(script);
    });
  }

  initMap() {
    const el = this.$refs.mapEl as HTMLElement;
    this.map = new (window as any).google.maps.Map(el, {
      center: this.center,
      zoom: this.zoom,
      mapTypeControl: false,
      streetViewControl: false,
    });
    this.geocoder = new (window as any).google.maps.Geocoder();
  }

  async renderMarkers() {
    if (!this.map) return;
    this.markers.forEach(m => m.setMap(null));
    this.markers = [];

    const bounds = new (window as any).google.maps.LatLngBounds();
    const toGeocode: { district: string; station: Station }[] = [];

    this.stations.forEach((s) => {
      const pos = this.parseLatLng(s);
      if (!pos) {
        if (s.district) toGeocode.push({ district: s.district, station: s });
        return;
      }
      const color = s.status && s.status.toLowerCase().includes('down') ? '#EF4444' : '#10B981';
      const marker = new (window as any).google.maps.Marker({
        position: pos,
        map: this.map,
        title: `${s.substation} (${s.district}) - ${s.status}`,
        icon: {
          path: 'M8 12a4 4 0 100-8 4 4 0 000 8zm0 2C5.33 14 0 15.34 0 18v2h16v-2c0-2.66-5.33-4-8-4z',
          fillColor: color,
          fillOpacity: 0.9,
          strokeWeight: 0,
          scale: 1.5,
          anchor: new (window as any).google.maps.Point(8, 18),
        },
      });
      this.markers.push(marker);
      bounds.extend(pos);
    });

    // Geocode districts for rows without coordinates
    if (toGeocode.length && this.geocoder) {
      for (const item of toGeocode) {
        const cacheKey = item.district.trim().toLowerCase();
        let pos = this.geocodeCache[cacheKey] || null;
        if (!pos) {
          // eslint-disable-next-line no-await-in-loop
          pos = await this.geocodeDistrict(item.district).catch(() => null);
          if (pos) this.geocodeCache[cacheKey] = pos;
        }
        if (pos) {
          const color = item.station.status && item.station.status.toLowerCase().includes('down') ? '#EF4444' : '#10B981';
          const marker = new (window as any).google.maps.Marker({
            position: pos,
            map: this.map,
            title: `${item.station.substation} (${item.station.district}) - ${item.station.status}`,
            icon: {
              path: 'M8 12a4 4 0 100-8 4 4 0 000 8zm0 2C5.33 14 0 15.34 0 18v2h16v-2c0-2.66-5.33-4-8-4z',
              fillColor: color,
              fillOpacity: 0.9,
              strokeWeight: 0,
              scale: 1.5,
              anchor: new (window as any).google.maps.Point(8, 18),
            },
          });
          this.markers.push(marker);
          bounds.extend(pos);
        }
      }
    }

    if (this.markers.length > 1) this.map.fitBounds(bounds);
    else {
      this.map.setCenter(this.center);
      this.map.setZoom(this.zoom);
    }
  }

  geocodeDistrict(query: string): Promise<{ lat: number; lng: number }> {
    return new Promise((resolve, reject) => {
      this.geocoder.geocode({ address: query }, (results: any, status: any) => {
        if (status === 'OK' && results && results[0]) {
          const loc = results[0].geometry.location;
          resolve({ lat: loc.lat(), lng: loc.lng() });
        } else {
          reject(new Error(`Geocode failed: ${status}`));
        }
      });
    });
  }
}
</script>

<style scoped>
.w-full { width: 100%; }
.h-96 { height: 24rem; }
</style>
